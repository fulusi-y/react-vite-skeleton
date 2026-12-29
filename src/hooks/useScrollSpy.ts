import { useEffect, useState } from 'react'

/**
 * 滚动位置侦测：返回当前穿过视口中带的分区 id（按传入顺序取第一个命中）。
 * 用 IntersectionObserver 观察分区，不监听 scroll 事件；首屏之前默认高亮第一项。
 */
export function useScrollSpy(
  ids: readonly string[],
  rootMargin = '-45% 0px -50% 0px',
): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || ids.length === 0) return
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (elements.length === 0) return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const current = ids.find((id) => visible.has(id))
        if (current) setActiveId(current)
      },
      { rootMargin, threshold: 0 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids, rootMargin])

  return activeId
}
