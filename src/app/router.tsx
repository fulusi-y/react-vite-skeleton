import { useLayoutEffect, useRef } from 'react'
import {
  createBrowserRouter,
  isRouteErrorResponse,
  Outlet,
  useLocation,
  useNavigationType,
  useRouteError,
} from 'react-router'
import { ErrorFallback } from '@/components/common/ErrorBoundary'
import { SITE } from '@/constants/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { AdminPage } from '@/pages/AdminPage'
import { ModelPage } from '@/pages/ModelPage'
import { PortalPage } from '@/pages/PortalPage'
import type { SurfaceId } from '@/types/theme'

/** 路由渲染 / 懒加载失败时的兜底界面，与根级 ErrorBoundary 共用 ErrorFallback */
function RootRouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  useDocumentMeta({
    title: notFound ? `页面不存在 | ${SITE.name}` : `页面加载失败 | ${SITE.name}`,
    description: notFound
      ? '这个地址没有对应页面，可返回门户页重新进入。'
      : '路由渲染或资源加载时发生错误，可刷新页面重试并复制诊断信息。',
    robots: 'noindex, nofollow',
  })

  if (notFound) {
    return (
      <ErrorFallback
        error={new Error('404 Not Found：这个地址没有对应页面')}
        title="页面不存在"
        description="这个地址没有对应页面。可以回到门户页，从首页重新进入。"
        onRetry={() => window.location.assign('/')}
        retryLabel="返回门户页"
      />
    )
  }

  return (
    <ErrorFallback
      error={error}
      title="页面加载失败"
      description="路由渲染或资源加载时发生错误。可刷新页面重试；若反复出现，复制诊断信息用于排查。"
      onRetry={() => window.location.reload()}
      retryLabel="刷新页面"
    />
  )
}

/**
 * 根布局：skip-link 是首个可聚焦元素；切路由时按导航类型处理滚动与焦点。
 * 用 layout effect 同步处理，View Transition 捕获新快照前滚动位置已复位。
 * 初始加载与浏览器后退 / 前进（POP）且无 hash 时不覆盖滚动位置，保留原生滚动恢复。
 */
function RootLayout() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const isFirstLocation = useRef(true)
  // 根级 skip-link 也要落在正确表面：Portal 用门户令牌，Admin 用工作台令牌
  const surface: SurfaceId = location.pathname.startsWith('/admin') ? 'admin' : 'portal'

  useLayoutEffect(() => {
    const isInitial = isFirstLocation.current
    isFirstLocation.current = false

    if (location.hash) {
      const rawId = location.hash.slice(1)
      const frame = window.requestAnimationFrame(() => {
        let id = rawId
        try {
          id = decodeURIComponent(rawId)
        } catch {
          /* 非法转义时按原样查找 */
        }
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (isInitial || navigationType === 'POP') return
    window.scrollTo(0, 0)
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [location.key, location.hash, navigationType])

  return (
    <div data-surface={surface} className="contents">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink shadow-float focus:translate-y-0"
      >
        跳到主要内容
      </a>
      <Outlet />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RootRouteError />,
    children: [
      { index: true, element: <PortalPage /> },
      { path: 'model', element: <ModelPage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
])
