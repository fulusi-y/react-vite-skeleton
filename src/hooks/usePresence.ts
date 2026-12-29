import { useEffect, useState, type RefObject } from 'react'

function parseDurationMs(value: string): number {
  const trimmed = value.trim()
  if (trimmed.endsWith('ms')) return Number.parseFloat(trimmed) || 0
  if (trimmed.endsWith('s')) return (Number.parseFloat(trimmed) || 0) * 1000
  return 0
}

/**
 * 退场保活：open 变 false 后保持挂载，等所在表面的 --duration-base 过渡跑完再卸载。
 * 元素读不到时长或减弱动效时立即卸载；组件用 data-state="open | closed" 驱动进出场过渡。
 */
export function usePresence(
  open: boolean,
  elementRef: RefObject<HTMLElement | null>,
  reduced: boolean,
): boolean {
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    if (open) {
      setMounted(true)
      return
    }
    if (!mounted) return
    if (reduced) {
      setMounted(false)
      return
    }
    const element = elementRef.current
    const raw = element ? window.getComputedStyle(element).getPropertyValue('--duration-base') : ''
    const wait = parseDurationMs(raw) || 180
    const timer = window.setTimeout(() => setMounted(false), wait + 40)
    return () => window.clearTimeout(timer)
  }, [open, mounted, reduced, elementRef])

  return mounted
}
