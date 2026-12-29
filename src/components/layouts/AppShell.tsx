import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface AppShellProps {
  /** 桌面端（lg 及以上）侧栏内容；窄屏隐藏，由页面在顶栏提供移动导航 */
  sidebar: ReactNode
  /** 侧栏的无障碍名称 */
  sidebarLabel?: string
  /** 顶栏内容；外壳负责吸顶、边框与毛玻璃底 */
  header?: ReactNode
  /** 是否让顶栏吸顶，默认 true */
  stickyHeader?: boolean
  children: ReactNode
  className?: string
}

/**
 * 应用外壳：固定宽度侧栏 + 右侧主列（顶栏 + 内容）。
 * 只负责骨架布局，不限定侧栏导航或顶栏内容；窄屏隐藏侧栏，由页面顶栏承接移动导航。
 */
export function AppShell({
  sidebar,
  sidebarLabel,
  header,
  stickyHeader = true,
  children,
  className,
}: AppShellProps) {
  return (
    <div
      data-surface="admin"
      className={cn('flex min-h-dvh bg-admin-canvas text-admin-ink', className)}
    >
      <aside
        aria-label={sidebarLabel}
        className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-admin-line bg-admin-sidebar lg:block"
      >
        {sidebar}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {header ? (
          <header className={cn('z-20 border-b border-admin-line', stickyHeader && 'glass-bar sticky top-0')}>
            {header}
          </header>
        ) : null}
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 scroll-mt-16 outline-none"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
