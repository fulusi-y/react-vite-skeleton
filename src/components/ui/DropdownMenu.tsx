import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react'
import { useMotion } from '@/hooks/useMotion'
import { usePresence } from '@/hooks/usePresence'
import { cn } from '@/lib/cn'
import { buttonClassName, type ButtonSize, type ButtonVariant } from './Button'

type FocusIntent = 'first' | 'last'

interface DropdownMenuContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  rootRef: RefObject<HTMLDivElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
  contentRef: RefObject<HTMLDivElement | null>
  openFocusRef: RefObject<FocusIntent | null>
  triggerId: string
  contentId: string
}

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null)

function useDropdownMenuContext(componentName: string) {
  const context = useContext(DropdownMenuContext)
  if (!context) throw new Error(`${componentName} 必须在 <DropdownMenu> 内使用`)
  return context
}

const MENU_ITEM_SELECTOR = '[role="menuitem"]:not([disabled]):not([aria-disabled="true"])'

function getMenuItems(content: HTMLElement | null) {
  if (!content) return []
  return Array.from(content.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR))
}

function focusMenuItem(content: HTMLElement | null, intent: FocusIntent) {
  const items = getMenuItems(content)
  const target = intent === 'last' ? items[items.length - 1] : items[0]
  target?.focus()
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }
  }
}

export interface DropdownMenuProps {
  /** 传入即受控；不传时用内部状态（可用 defaultOpen 设初值） */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children: ReactNode
}

/**
 * 轻量下拉菜单：受控 / 非受控两用；外部 pointerdown 与 Esc 关闭。
 * 菜单绝对定位在根容器内（不自动翻转 / 碰撞检测），对齐方式由 align / side 显式指定。
 */
export function DropdownMenu({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}: DropdownMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const open = controlledOpen ?? uncontrolledOpen

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange],
  )

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const openFocusRef = useRef<FocusIntent | null>(null)
  const wasOpenRef = useRef(open)

  // 由关闭切到打开时决定初始焦点：触发器指定的 first/last 优先，否则默认第一项；初始即打开不抢焦点
  if (open !== wasOpenRef.current) {
    if (open) openFocusRef.current ??= 'first'
    else openFocusRef.current = null
    wasOpenRef.current = open
  }

  const baseId = useId()
  const triggerId = `${baseId}-trigger`
  const contentId = `${baseId}-content`

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Node && rootRef.current?.contains(target)) return
      setOpen(false)
    }
    // 捕获阶段处理 Esc：菜单在 Dialog 内打开时先关菜单，不让对话框一起关闭
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [open, setOpen])

  const context = useMemo<DropdownMenuContextValue>(
    () => ({ open, setOpen, rootRef, triggerRef, contentRef, openFocusRef, triggerId, contentId }),
    [open, setOpen, triggerId, contentId],
  )

  return (
    <DropdownMenuContext value={context}>
      <div ref={rootRef} className={cn('relative inline-flex', className)}>
        {children}
      </div>
    </DropdownMenuContext>
  )
}

export interface DropdownMenuTriggerProps extends ComponentProps<'button'> {
  /** 复用 Button 外观，默认描边小号 */
  variant?: ButtonVariant
  size?: ButtonSize
}

/** 菜单触发器：沿用 Button 的 class 工厂；点击切换，↓ / ↑ 打开并把焦点送进菜单 */
export function DropdownMenuTrigger({
  variant = 'outline',
  size = 'sm',
  className,
  children,
  onClick,
  onKeyDown,
  ref,
  id,
  type = 'button',
  ...props
}: DropdownMenuTriggerProps) {
  const { open, setOpen, triggerRef, contentRef, openFocusRef, triggerId, contentId } =
    useDropdownMenuContext('DropdownMenuTrigger')

  return (
    <button
      {...props}
      ref={mergeRefs(triggerRef, ref)}
      id={id ?? triggerId}
      type={type}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      className={buttonClassName({ variant, size, className })}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (!open) openFocusRef.current = 'first'
        setOpen(!open)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented) return
        // 焦点仍在触发器上时（如空菜单）按 Tab：关闭菜单，把后续移动交给浏览器默认行为
        if (open && event.key === 'Tab') {
          setOpen(false)
          return
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        const intent: FocusIntent = event.key === 'ArrowUp' ? 'last' : 'first'
        if (open) {
          focusMenuItem(contentRef.current, intent)
        } else {
          openFocusRef.current = intent
          setOpen(true)
        }
      }}
    >
      {children}
    </button>
  )
}

export interface DropdownMenuContentProps extends ComponentProps<'div'> {
  /** 与触发器左对齐或右对齐，默认 start */
  align?: 'start' | 'end'
  /** 在触发器下方或上方展开，默认 bottom */
  side?: 'bottom' | 'top'
}

/** 菜单面板：role=menu；方向键循环、Home / End 跳转；Tab 归还焦点并关闭 */
export function DropdownMenuContent({
  align = 'start',
  side = 'bottom',
  className,
  children,
  onKeyDown,
  ...props
}: DropdownMenuContentProps) {
  const { open, setOpen, triggerRef, contentRef, openFocusRef, triggerId, contentId } =
    useDropdownMenuContext('DropdownMenuContent')
  const { reduced } = useMotion()
  // 关闭后保持挂载跑完退场过渡，再卸载；减弱动效时立即卸载
  const mounted = usePresence(open, contentRef, reduced)

  useEffect(() => {
    if (!open) return
    const content = contentRef.current
    if (!content) return
    // 触发器可以带自定义 id；菜单的可访问名称始终指向真实触发器
    content.setAttribute('aria-labelledby', triggerRef.current?.id || triggerId)
    const intent = openFocusRef.current
    if (!intent) return
    focusMenuItem(content, intent)
    openFocusRef.current = null
  }, [open, triggerRef, contentRef, openFocusRef, triggerId])

  if (!mounted) return null

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const content = contentRef.current
    if (!content) return
    const items = getMenuItems(content)
    const activeIndex =
      document.activeElement instanceof HTMLElement ? items.indexOf(document.activeElement) : -1

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (items.length === 0) return
      const step = event.key === 'ArrowDown' ? 1 : -1
      const nextIndex =
        activeIndex === -1
          ? step === 1
            ? 0
            : items.length - 1
          : (activeIndex + step + items.length) % items.length
      items[nextIndex]?.focus()
      return
    }

    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      if (items.length === 0) return
      items[event.key === 'Home' ? 0 : items.length - 1]?.focus()
      return
    }

    if (event.key === 'Tab') {
      // 先把焦点放回触发器，再让浏览器按默认顺序移到触发器之后 / 之前
      triggerRef.current?.focus()
      setOpen(false)
    }
  }

  const originClass =
    side === 'bottom'
      ? align === 'start'
        ? 'origin-top-left'
        : 'origin-top-right'
      : align === 'start'
        ? 'origin-bottom-left'
        : 'origin-bottom-right'

  return (
    <div
      {...props}
      ref={contentRef}
      id={contentId}
      data-state={open ? 'open' : 'closed'}
      inert={!open}
      role="menu"
      aria-labelledby={triggerRef.current?.id || triggerId}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={cn(
        'menu-surface absolute z-50 min-w-48 rounded-lg border border-line bg-raised p-1 shadow-float outline-none',
        side === 'bottom' ? 'top-full mt-1.5' : 'bottom-full mb-1.5',
        align === 'start' ? 'left-0' : 'right-0',
        originClass,
        className,
      )}
    >
      {children}
    </div>
  )
}

export interface DropdownMenuItemProps extends Omit<ComponentProps<'button'>, 'onSelect'> {
  /** 左侧 16px 图标 */
  icon?: ReactNode
  /** 标题下方的次要说明（12px） */
  description?: ReactNode
  /** danger 用于删除、移除等破坏性操作，文字与悬停底走 danger 令牌 */
  tone?: 'default' | 'danger'
  /** 选中后是否关闭菜单并把焦点还给触发器，默认 true */
  closeOnSelect?: boolean
  onSelect?: () => void
}

/** 菜单项：role=menuitem，tabIndex=-1 由方向键移动焦点；原生 button 保留 Enter / Space 触发 */
export function DropdownMenuItem({
  icon,
  description,
  tone = 'default',
  closeOnSelect = true,
  onSelect,
  disabled,
  className,
  children,
  onClick,
  onMouseEnter,
  type = 'button',
  ...props
}: DropdownMenuItemProps) {
  const { setOpen, triggerRef } = useDropdownMenuContext('DropdownMenuItem')

  const handleClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || disabled) return
    onSelect?.()
    if (closeOnSelect) {
      setOpen(false)
      triggerRef.current?.focus()
    }
  }

  return (
    <button
      {...props}
      type={type}
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      onClick={handleClick}
      // 鼠标移入即接管焦点，保证「高亮项 = 回车会触发的项」，也避免 hover 与 focus 同时高亮两项
      onMouseEnter={(event) => {
        onMouseEnter?.(event)
        if (event.defaultPrevented || disabled) return
        event.currentTarget.focus()
      }}
      className={cn(
        'group flex min-h-8 w-full items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-left text-sm outline-none select-none transition-colors duration-fast disabled:pointer-events-none disabled:opacity-50',
        tone === 'danger'
          ? 'text-danger hover:bg-danger-soft focus:bg-danger-soft'
          : 'text-ink hover:bg-selected focus:bg-selected',
        className,
      )}
    >
      {icon ? (
        <span
          aria-hidden
          className={cn(
            'grid size-4 shrink-0 place-items-center [&_svg]:size-4',
            tone === 'danger'
              ? 'text-danger'
              : 'text-ink-muted group-hover:text-ink group-focus:text-ink',
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{children}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-4 font-normal text-ink-muted">
            {description}
          </span>
        ) : null}
      </span>
    </button>
  )
}

export function DropdownMenuLabel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="presentation"
      className={cn('px-2.5 pt-2 pb-1 text-xs font-medium text-ink-muted', className)}
      {...props}
    />
  )
}

export function DropdownMenuSeparator({ className, ...props }: ComponentProps<'div'>) {
  return <div role="separator" className={cn('my-1 h-px bg-line', className)} {...props} />
}
