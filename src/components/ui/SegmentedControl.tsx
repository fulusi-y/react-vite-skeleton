import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/cn'

export interface SegmentedOption<T extends string> {
  id: T
  label: ReactNode
  icon?: ReactNode
  title?: string
  disabled?: boolean
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** 无障碍名称，写到 role="radiogroup" 上 */
  ariaLabel: string
  className?: string
  /** 追加到每个选项按钮上，用于分配宽度（例如 flex-1 sm:flex-none） */
  optionClassName?: string
}

interface ThumbRect {
  x: number
  y: number
  width: number
  height: number
}

/**
 * 分段单选：底轨 + 跟随选中项滑动的指示块。
 * 只过渡 transform（宽高瞬时贴合），入场的下一帧才启用过渡，避免从原点滑入。
 * 采用 roving tabindex：Tab 只停在当前项，方向键循环切换并选中，Home / End 到首尾。
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
  optionClassName,
}: SegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef(new Map<T, HTMLButtonElement | null>())
  const [thumb, setThumb] = useState<ThumbRect | null>(null)
  const [thumbReady, setThumbReady] = useState(false)

  const measureThumb = useCallback(() => {
    const container = containerRef.current
    const active = optionRefs.current.get(value)
    if (!container || !active) {
      setThumb(null)
      return
    }
    const containerRect = container.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    const next: ThumbRect = {
      // 指示块以绝对定位 left/top 0 贴在容器 padding box，减去边框宽度才是同一坐标系
      x: activeRect.left - containerRect.left - container.clientLeft,
      y: activeRect.top - containerRect.top - container.clientTop,
      width: activeRect.width,
      height: activeRect.height,
    }
    setThumb((previous) =>
      previous &&
      previous.x === next.x &&
      previous.y === next.y &&
      previous.width === next.width &&
      previous.height === next.height
        ? previous
        : next,
    )
  }, [value])

  useLayoutEffect(() => {
    measureThumb()
    const container = containerRef.current
    if (!container || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measureThumb)
    observer.observe(container)
    optionRefs.current.forEach((option) => {
      if (option) observer.observe(option)
    })
    return () => observer.disconnect()
  }, [measureThumb, options])

  useLayoutEffect(() => {
    if (!thumb || thumbReady) return
    const frame = requestAnimationFrame(() => setThumbReady(true))
    return () => cancelAnimationFrame(frame)
  }, [thumb, thumbReady])

  const enabledOptions = options.filter((option) => !option.disabled)
  const activeEnabled = enabledOptions.some((option) => option.id === value)
  const rovingId = activeEnabled ? value : enabledOptions[0]?.id

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { key } = event
    if (
      key !== 'ArrowLeft' &&
      key !== 'ArrowRight' &&
      key !== 'ArrowUp' &&
      key !== 'ArrowDown' &&
      key !== 'Home' &&
      key !== 'End'
    ) {
      return
    }
    if (enabledOptions.length === 0) return
    event.preventDefault()

    const currentIndex = enabledOptions.findIndex((option) => option.id === value)
    let nextIndex = currentIndex
    if (key === 'ArrowRight' || key === 'ArrowDown') {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % enabledOptions.length
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      nextIndex = currentIndex <= 0 ? enabledOptions.length - 1 : currentIndex - 1
    } else if (key === 'Home') {
      nextIndex = 0
    } else if (key === 'End') {
      nextIndex = enabledOptions.length - 1
    }

    const next = enabledOptions[nextIndex]
    if (!next) return
    if (next.id !== value) onChange(next.id)
    optionRefs.current.get(next.id)?.focus()
  }

  const thumbStyle = thumb
    ? ({
        width: thumb.width,
        height: thumb.height,
        transform: `translate3d(${thumb.x}px, ${thumb.y}px, 0)`,
      } satisfies CSSProperties)
    : undefined

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label={ariaLabel}
      data-thumb-ready={thumbReady || undefined}
      onKeyDown={handleKeyDown}
      className={cn('relative inline-flex rounded-lg border border-line bg-well p-1', className)}
    >
      {thumb ? (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute top-0 left-0 z-0 rounded-md bg-surface shadow-card dark:shadow-top',
            thumbReady && 'transition-transform duration-base ease-enter',
          )}
          style={thumbStyle}
        />
      ) : null}
      {options.map((option) => {
        const active = option.id === value
        return (
          <button
            key={option.id}
            ref={(node) => {
              optionRefs.current.set(option.id, node)
            }}
            type="button"
            role="radio"
            aria-checked={active}
            title={option.title}
            disabled={option.disabled}
            tabIndex={option.id === rovingId ? 0 : -1}
            onClick={() => onChange(option.id)}
            className={cn(
              'relative z-10 inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-3 text-sm whitespace-nowrap transition-colors duration-fast',
              'disabled:pointer-events-none disabled:opacity-50',
              active ? 'font-medium text-ink' : 'text-ink-muted hover:text-ink',
              optionClassName,
            )}
          >
            {option.icon}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
