import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { BrandMark } from '@/components/common/BrandMark'
import { Badge } from '@/components/ui/Badge'
import { SITE } from '@/constants/site'
import type { ThemePreviewPalette } from '@/constants/theme'
import { cn } from '@/lib/cn'
import { NAV_ITEMS, type ViewId } from './adminData'

interface WorkspaceSidebarProps {
  view: ViewId
  projectCount: number
  themeLabel: string
  modeLabel: string
  palette: ThemePreviewPalette
  onNavigate: (view: ViewId) => void
  onOpenAppearance: () => void
}

/**
 * 桌面端侧栏内容：品牌、主导航、门户入口与当前外观入口（由 AppShell 负责吸顶与窄屏隐藏）。
 * 当前项的底色由一块共享指示块随 view 平移（transform 过渡），切换视图时不会硬切。
 */
export function WorkspaceSidebar({
  view,
  projectCount,
  themeLabel,
  modeLabel,
  palette,
  onNavigate,
  onOpenAppearance,
}: WorkspaceSidebarProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef(new Map<ViewId, HTMLButtonElement | null>())
  const [indicator, setIndicator] = useState<{ y: number; height: number } | null>(null)
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const list = listRef.current
    const active = itemRefs.current.get(view)
    if (!list || !active) {
      setIndicator(null)
      return
    }
    const listRect = list.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    const next = { y: rect.top - listRect.top, height: rect.height }
    setIndicator((previous) =>
      previous && previous.y === next.y && previous.height === next.height ? previous : next,
    )
  }, [view])

  useLayoutEffect(() => {
    measure()
    const list = listRef.current
    if (!list || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [measure])

  // 首帧只贴合位置，下一帧才启用过渡，避免指示块从顶部滑入
  useLayoutEffect(() => {
    if (!indicator || ready) return
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, ready])

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center border-b border-admin-line px-4">
        <BrandMark version={SITE.version} className="w-full" />
      </div>

      <nav aria-label="主导航" className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-2.5 pb-2 text-xs font-medium tracking-wide text-admin-ink-muted">工作台</p>
        <ul ref={listRef} className="relative space-y-1">
          {indicator ? (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 z-0 rounded-md bg-admin-selected',
                ready && 'transition-transform duration-base ease-enter',
              )}
              style={{
                height: indicator.height,
                transform: `translate3d(0, ${indicator.y}px, 0)`,
              }}
            />
          ) : null}
          {NAV_ITEMS.map((item) => {
            const active = item.id === view
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  ref={(node) => {
                    itemRefs.current.set(item.id, node)
                  }}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'relative z-10 flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors duration-fast',
                    active
                      ? 'font-medium text-admin-ink'
                      : 'text-admin-ink-muted hover:bg-admin-subtle hover:text-admin-ink',
                  )}
                >
                  <Icon aria-hidden className="size-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'projects' ? (
                    <Badge tone="neutral" className="ml-auto h-5 px-1.5 font-mono tabular-nums">
                      {projectCount}
                    </Badge>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-5 border-t border-admin-line pt-4">
          <p className="px-2.5 pb-2 text-xs font-medium tracking-wide text-admin-ink-muted">页面</p>
          <Link
            to="/"
            viewTransition
            className="flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm text-admin-ink-muted transition-colors duration-fast hover:bg-admin-subtle hover:text-admin-ink"
          >
            <ArrowUpRight aria-hidden className="size-4 shrink-0" />
            <span>查看门户页</span>
          </Link>
        </div>
      </nav>

      <div className="shrink-0 border-t border-admin-line p-3">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onOpenAppearance}
          className="flex w-full items-center gap-3 rounded-lg border border-admin-line bg-admin-surface p-2.5 text-left shadow-admin-card transition-colors duration-fast hover:border-admin-line-strong hover:bg-admin-selected dark:shadow-admin-top"
        >
          {/* 缩略色板取自 THEMES[].preview.admin（与 admin.css 同源），只用于主题示意 */}
          <span
            aria-hidden
            className="relative block h-9 w-12 shrink-0 overflow-hidden rounded-md border"
            style={{ backgroundColor: palette.canvas, borderColor: palette.line }}
          >
            <span
              className="absolute inset-y-0 left-0 w-3 border-r"
              style={{ backgroundColor: palette.inset, borderColor: palette.line }}
            />
            <span
              className="absolute top-2 left-5 h-1 w-4 rounded-full"
              style={{ backgroundColor: palette.line }}
            />
            <span
              className="absolute bottom-2 left-5 h-1.5 w-5 rounded-full"
              style={{ backgroundColor: palette.accent }}
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-admin-ink">外观</span>
            <span
              className="mt-0.5 block truncate text-xs text-admin-ink-muted"
              title={`${themeLabel} / ${modeLabel}`}
            >
              {themeLabel} / {modeLabel}
            </span>
          </span>
          <SlidersHorizontal aria-hidden className="size-4 shrink-0 text-admin-ink-muted" />
        </button>
        <p className="mt-2 px-1 text-xs text-admin-ink-muted">本地预览：示例数据刷新即重置</p>
      </div>
    </div>
  )
}
