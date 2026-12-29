import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { startViewTransition } from '@/lib/motion'

/**
 * 把 store 里的主题 / 明暗状态同步到 <html>：data-theme 与 .dark 是独立维度。
 * 首次挂载直接写入；之后的切换用 View Transition 做整页交叉淡化（减弱动效时瞬间完成）。
 * 主题元数据在 constants/theme.ts；system 偏好的解析与订阅统一在 useTheme().resolvedMode。
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme, resolvedMode } = useTheme()
  const appliedRef = useRef<{ theme: string; mode: string } | null>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    const apply = () => {
      root.dataset.theme = theme
      root.classList.toggle('dark', resolvedMode === 'dark')
    }
    const previous = appliedRef.current
    appliedRef.current = { theme, mode: resolvedMode }
    if (!previous || (previous.theme === theme && previous.mode === resolvedMode)) {
      apply()
      return
    }
    startViewTransition(apply)
  }, [theme, resolvedMode])

  return <>{children}</>
}
