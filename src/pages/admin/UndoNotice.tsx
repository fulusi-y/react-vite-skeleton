import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'

const UNDO_WINDOW_MS = 8000

export interface UndoNoticeItem {
  key: string
  projectName: string
}

interface UndoNoticeProps {
  /** 当前待撤销的删除；null 表示没有，组件保持挂载跑完退场再卸载 */
  notice: UndoNoticeItem | null
  onUndo: () => void
  onExpire: () => void
}

/**
 * 删除撤销条：8 秒窗口，悬停或焦点在条内时暂停计时，离开恢复。
 * 撤销按钮为 outline 小按钮（不抢页头主按钮）；自动消失不移动焦点。
 * 退场由 data-state="closed" 驱动，新删除替换旧条时复用同一实例并重置窗口。
 */
export function UndoNotice({ notice, onUndo, onExpire }: UndoNoticeProps) {
  const undoRef = useRef<HTMLButtonElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const { reduced } = useMotion()
  const open = notice !== null
  const mounted = usePresence(open, surfaceRef, reduced)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused
  const remainingRef = useRef(UNDO_WINDOW_MS)
  const startedAtRef = useRef(0)
  const expiredRef = useRef(false)
  const onExpireRef = useRef(onExpire)
  // 退场期间 notice 已为 null，保留最后一条内容，避免提示条在淡出时突然变空
  const lastNoticeRef = useRef<UndoNoticeItem | null>(notice)
  if (notice) lastNoticeRef.current = notice
  const shown = notice ?? lastNoticeRef.current
  const noticeKey = notice?.key ?? null

  useEffect(() => {
    onExpireRef.current = onExpire
  })

  // 新删除替换旧条：重置窗口，并把焦点移到唯一的恢复操作上
  useEffect(() => {
    if (!noticeKey) return
    remainingRef.current = UNDO_WINDOW_MS
    expiredRef.current = false
    setHovered(false)
    const frame = window.requestAnimationFrame(() => {
      undoRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [noticeKey])

  useEffect(() => {
    if (!noticeKey || paused) return
    startedAtRef.current = Date.now()
    const timer = window.setTimeout(() => {
      if (expiredRef.current) return
      expiredRef.current = true
      onExpireRef.current()
    }, remainingRef.current)
    return () => {
      window.clearTimeout(timer)
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (Date.now() - startedAtRef.current),
      )
    }
  }, [paused, noticeKey])

  if (!mounted || !shown) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 lg:pl-60">
      <div
        ref={surfaceRef}
        data-state={open ? 'open' : 'closed'}
        inert={!open}
        role="region"
        aria-label="删除撤销"
        className={cn(
          'pointer-events-auto flex w-full max-w-md flex-wrap items-center gap-3 rounded-lg border border-admin-line bg-admin-raised px-4 py-3 shadow-admin-float',
          'toast-surface',
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocused(false)
          }
        }}
      >
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="min-w-0 flex-1 text-sm leading-5 wrap-anywhere text-admin-ink"
        >
          已删除「{shown.projectName}」
        </p>
        <Button
          ref={undoRef}
          variant="outline"
          size="sm"
          onClick={onUndo}
          aria-label={`撤销删除「${shown.projectName}」`}
        >
          撤销
        </Button>
      </div>
    </div>
  )
}
