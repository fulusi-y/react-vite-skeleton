import { useLayoutEffect, type ReactNode } from 'react'
import { useMotion } from '@/hooks/useMotion'

/**
 * 把动效偏好同步到 <html>：显式「减弱」写 data-motion="reduced"（CSS 与 lib/motion 都读它），
 * 跟随系统时不写属性，由 prefers-reduced-motion 媒体查询兜底。
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { motion } = useMotion()

  useLayoutEffect(() => {
    const root = document.documentElement
    if (motion === 'reduced') root.dataset.motion = 'reduced'
    else delete root.dataset.motion
  }, [motion])

  return <>{children}</>
}
