import { useLayoutEffect, useRef, type DependencyList, type RefObject } from 'react'

function parseDurationMs(value: string, fallback: number): number {
  const trimmed = value.trim()
  if (trimmed.endsWith('ms')) return Number.parseFloat(trimmed) || fallback
  if (trimmed.endsWith('s')) return (Number.parseFloat(trimmed) || 0) * 1000 || fallback
  return fallback
}

/**
 * 列表增删 / 重排的连续性（FLIP）：容器内带 data-flip-id 的子项在每次布局后与上次位置比较，
 * 用 Web Animations API 从旧位置平移回新位置；新出现的项淡入上移。
 * 只动画 transform / opacity，时长与缓动读当前表面的契约令牌；首次测量不播动画。
 */
export function useFlip<T extends HTMLElement>(deps: DependencyList, reduced: boolean): RefObject<T | null> {
  const containerRef = useRef<T>(null)
  const rectsRef = useRef(new Map<string, DOMRect>())

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    const nodes = container.querySelectorAll<HTMLElement>('[data-flip-id]')
    const next = new Map<string, DOMRect>()
    const hadItems = rectsRef.current.size > 0

    for (const node of nodes) {
      const id = node.dataset.flipId
      if (!id) continue
      const rect = node.getBoundingClientRect()
      next.set(id, rect)
      if (reduced) continue
      const style = window.getComputedStyle(node)
      const duration = parseDurationMs(style.getPropertyValue('--duration-base'), 180)
      const easing = style.getPropertyValue('--ease-enter').trim() || 'ease-out'
      const distance = Number.parseFloat(style.getPropertyValue('--motion-distance')) || 6
      const previous = rectsRef.current.get(id)

      if (!previous) {
        if (hadItems) {
          node.animate(
            [
              { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
              { opacity: 1, transform: 'translate3d(0, 0, 0)' },
            ],
            { duration, easing },
          )
        }
        continue
      }

      const dx = previous.left - rect.left
      const dy = previous.top - rect.top
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue
      node.animate(
        [{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: 'translate3d(0, 0, 0)' }],
        { duration, easing },
      )
    }

    rectsRef.current = next
  }, deps)

  return containerRef
}
