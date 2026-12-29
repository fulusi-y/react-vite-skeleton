import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'
import { Button } from './Button'

export type DialogSize = 'sm' | 'md' | 'lg'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** 标题左侧的中性色图标块（16px 图标） */
  icon?: ReactNode
  children?: ReactNode
  /** 底部操作区，默认右对齐；左侧放说明时给子元素加 mr-auto */
  footer?: ReactNode
  size?: DialogSize
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
  showClose?: boolean
  /** 作用在对话框面板上，可覆盖宽度或高度上限 */
  className?: string
  bodyClassName?: string
}

const SIZES: Record<DialogSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'summary',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.getClientRects().length > 0 &&
      window.getComputedStyle(element).visibility !== 'hidden' &&
      !element.closest('[inert]'),
  )
}

/* 多个 Dialog 同时挂载时只有最顶层的响应 Esc / Tab；滚动锁按层数计数，关闭最后一层才恢复 */
const dialogStack: symbol[] = []
let scrollLockDepth = 0
let savedBodyOverflow = ''
let savedBodyPaddingRight = ''

function lockBodyScroll() {
  if (scrollLockDepth === 0) {
    const body = document.body
    savedBodyOverflow = body.style.overflow
    savedBodyPaddingRight = body.style.paddingRight
    // 隐藏滚动条会让页面横向抖动，按缺口补 padding-right
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarGap > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${currentPadding + scrollbarGap}px`
    }
    body.style.overflow = 'hidden'
  }
  scrollLockDepth += 1
}

function unlockBodyScroll() {
  scrollLockDepth = Math.max(0, scrollLockDepth - 1)
  if (scrollLockDepth === 0) {
    const body = document.body
    body.style.overflow = savedBodyOverflow
    body.style.paddingRight = savedBodyPaddingRight
  }
}

/**
 * 模态对话框：受控 open；portal 到 body，负责焦点圈定与归还、背景滚动锁、Esc / 遮罩关闭。
 * 初始焦点优先保留子元素的 React autoFocus，其次 [data-autofocus]，再退到第一个可聚焦元素或面板本身。
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  icon,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  showClose = true,
  className,
  bodyClassName,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const descriptionId = `${baseId}-description`
  const { reduced } = useMotion()
  // 关闭后保持挂载跑完退场过渡（data-state="closed"），再卸载；减弱动效时立即卸载
  const mounted = usePresence(open, panelRef, reduced)
  const state = open ? 'open' : 'closed'

  // 在提交前记录打开前的焦点：React autoFocus 会在 commit 阶段先于 effect 抢走焦点
  const wasOpenRef = useRef(false)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  if (open !== wasOpenRef.current) {
    if (open && typeof document !== 'undefined') {
      const active = document.activeElement
      restoreFocusRef.current = active instanceof HTMLElement ? active : null
    }
    wasOpenRef.current = open
  }

  // 回调走 ref，避免父组件每次渲染换内联函数时重新执行锁滚动 / 抢焦点
  const latestRef = useRef({ onOpenChange, closeOnEscape })
  useEffect(() => {
    latestRef.current = { onOpenChange, closeOnEscape }
  })

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return

    const stackId = Symbol('dialog')
    dialogStack.push(stackId)
    lockBodyScroll()
    const restoreTarget = restoreFocusRef.current

    const activeOnOpen = document.activeElement
    if (!(activeOnOpen instanceof HTMLElement && panel.contains(activeOnOpen) && activeOnOpen !== panel)) {
      const preferred = panel.querySelector<HTMLElement>('[data-autofocus]')
      if (preferred) preferred.focus()
      const afterPreferred = document.activeElement
      if (
        !(afterPreferred instanceof HTMLElement && panel.contains(afterPreferred) && afterPreferred !== panel)
      ) {
        const first = getFocusable(panel)[0]
        if (first) first.focus()
        else panel.focus()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (dialogStack[dialogStack.length - 1] !== stackId) return

      if (event.key === 'Escape') {
        if (!latestRef.current.closeOnEscape) return
        event.preventDefault()
        event.stopPropagation()
        latestRef.current.onOpenChange(false)
        return
      }

      if (event.key !== 'Tab') return
      const focusables = getFocusable(panel)
      if (focusables.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      const isInside = active instanceof Node && panel.contains(active)

      if (event.shiftKey) {
        if (!isInside || active === first || active === panel) {
          event.preventDefault()
          last.focus()
        }
      } else if (!isInside || active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      const stackIndex = dialogStack.lastIndexOf(stackId)
      if (stackIndex !== -1) dialogStack.splice(stackIndex, 1)
      unlockBodyScroll()
      if (restoreTarget?.isConnected) restoreTarget.focus()
    }
  }, [open])

  if (!mounted || typeof document === 'undefined') return null

  return createPortal(
    <div
      data-state={state}
      inert={!open}
      className="overlay-backdrop fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (!open) return
        if (event.button !== 0 || event.target !== event.currentTarget) return
        // 阻止按下遮罩时浏览器把焦点移到 body：关闭后的焦点归还才能回到原触发元素，锁定遮罩时焦点也不外泄
        event.preventDefault()
        if (closeOnBackdrop) onOpenChange(false)
      }}
    >
      <div
        ref={panelRef}
        data-state={state}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'overlay-panel flex max-h-[min(86dvh,52rem)] w-full flex-col overflow-hidden rounded-xl border border-line bg-raised text-ink shadow-float outline-none',
          SIZES[size],
          className,
        )}
      >
        <header className="flex shrink-0 items-start gap-3 border-b border-line px-5 py-4">
          {icon ? (
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-well text-ink-muted [&_svg]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-display text-base leading-6 font-semibold tracking-tight text-ink"
            >
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="mt-0.5 text-sm leading-5 text-ink-muted">
                {description}
              </p>
            ) : null}
          </div>
          {showClose ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="关闭对话框"
              className="-mt-1 -mr-1.5 text-ink-muted hover:bg-selected hover:text-ink"
              onClick={() => onOpenChange(false)}
            >
              <X aria-hidden className="size-4" />
            </Button>
          ) : null}
        </header>

        {children !== undefined && children !== null ? (
          <div
            className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5', bodyClassName)}
          >
            {children}
          </div>
        ) : null}

        {footer ? (
          <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
