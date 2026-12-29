import { useSyncExternalStore } from 'react'
import { useUIStore } from '@/stores/uiStore'
import type { ResolvedMode } from '@/types/theme'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function subscribeSystemDark(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSystemDark() {
  return window.matchMedia(DARK_QUERY).matches
}

/** 主题与明暗状态的唯一读取入口：组件与页面一律经 hooks 取状态，不直接引用 stores */
export function useTheme() {
  const theme = useUIStore((state) => state.theme)
  const mode = useUIStore((state) => state.mode)
  const setTheme = useUIStore((state) => state.setTheme)
  const setMode = useUIStore((state) => state.setMode)
  // mode 为 system 时解析并订阅系统偏好；显式 light / dark 不读系统值
  const systemDark = useSyncExternalStore(subscribeSystemDark, getSystemDark, () => false)
  const resolvedMode: ResolvedMode = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode
  return { theme, mode, resolvedMode, setTheme, setMode }
}
