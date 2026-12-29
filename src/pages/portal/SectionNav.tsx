import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import type { PortalSection } from './portalContent'

interface SectionNavProps {
  sections: readonly PortalSection[]
  activeId: string | null
}

/**
 * 顶栏分区导航：滚动侦测当前分区（useScrollSpy），当前项下方有一块随选中项平移的指示条。
 * 指示条只过渡 transform，首帧贴合位置后下一帧才启用过渡。
 */
export function SectionNav({ sections, activeId }: SectionNavProps) {
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement | null>())
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null)
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const nav = navRef.current
    const active = activeId ? linkRefs.current.get(activeId) : null
    if (!nav || !active) {
      setIndicator(null)
      return
    }
    const navRect = nav.getBoundingClientRect()
    const rect = active.getBoundingClientRect()
    const next = { x: rect.left - navRect.left, width: rect.width }
    setIndicator((previous) =>
      previous && previous.x === next.x && previous.width === next.width ? previous : next,
    )
  }, [activeId])

  useLayoutEffect(() => {
    measure()
    const nav = navRef.current
    if (!nav || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [measure])

  useLayoutEffect(() => {
    if (!indicator || ready) return
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [indicator, ready])

  return (
    <nav ref={navRef} aria-label="页面分区" className="relative hidden items-center gap-6 md:flex">
      {indicator ? (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-portal-brand-ink',
            ready && 'transition-transform duration-base ease-enter',
          )}
          style={{ width: indicator.width, transform: `translate3d(${indicator.x}px, 0, 0)` }}
        />
      ) : null}
      {sections.map((section) => {
        const active = section.id === activeId
        return (
          <a
            key={section.id}
            ref={(node) => {
              linkRefs.current.set(section.id, node)
            }}
            href={`#${section.id}`}
            aria-current={active ? 'location' : undefined}
            className={cn(
              'rounded-sm pb-1 text-sm transition-colors duration-fast',
              active
                ? 'font-medium text-portal-ink'
                : 'text-portal-ink-soft hover:text-portal-ink',
            )}
          >
            {section.label}
          </a>
        )
      })}
    </nav>
  )
}
