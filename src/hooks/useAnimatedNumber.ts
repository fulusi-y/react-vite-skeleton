import { useEffect, useRef, useState } from 'react'

const TWEEN_MS = 320

function easeOutExpo(progress: number) {
  return progress >= 1 ? 1 : 1 - 2 ** (-10 * progress)
}

/**
 * 数字变化的补间：从当前显示值过渡到新值（easeOutExpo，320ms）。
 * 首次渲染直接取终值；减弱动效或 null 立即切换，避免状态跳变时数字硬切。
 */
export function useAnimatedNumber(value: number | null, reduced: boolean): number | null {
  const [display, setDisplay] = useState<number | null>(value)
  const displayRef = useRef<number | null>(value)

  useEffect(() => {
    displayRef.current = display
  }, [display])

  useEffect(() => {
    const from = displayRef.current
    if (value === null || from === null || from === value) {
      setDisplay(value)
      return
    }
    if (reduced) {
      setDisplay(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / TWEEN_MS)
      const next = Math.round(from + (value - from) * easeOutExpo(progress))
      displayRef.current = next
      setDisplay(next)
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [value, reduced])

  return display
}
