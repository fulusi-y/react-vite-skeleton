import { flushSync } from 'react-dom'

interface ViewTransitionLike {
  finished: Promise<void>
  ready: Promise<void>
  updateCallbackDone: Promise<void>
  skipTransition: () => void
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => ViewTransitionLike
}

/** 当前是否处于减弱动效：显式偏好写在 html[data-motion='reduced']，跟随系统时看媒体查询 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  if (document.documentElement.dataset.motion === 'reduced') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 用 View Transitions 包裹一次直接改 DOM 的更新（主题 / 明暗切换）。
 * 不支持或减弱动效时同步执行 update，不阻断交互；返回是否真的启动了过渡。
 */
export function startViewTransition(update: () => void): boolean {
  if (typeof document === 'undefined') {
    update()
    return false
  }
  const start = (document as ViewTransitionDocument).startViewTransition
  if (!start || prefersReducedMotion()) {
    update()
    return false
  }
  const transition = start.call(document, update)
  // 连续切换时浏览器会跳过前一次过渡，finished 随之 reject，静默忽略即可
  transition.finished.catch(() => {})
  return true
}

/**
 * 用 View Transitions 包裹一次 React 状态更新（视图切换 / 详情展开 / 比较器）。
 * flushSync 让 DOM 在过渡回调内同步提交，新快照才能捕捉到更新后的界面。
 */
export function withViewTransition(update: () => void): boolean {
  return startViewTransition(() => flushSync(update))
}
