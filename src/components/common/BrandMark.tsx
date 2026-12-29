import { Layers } from 'lucide-react'
import { SITE } from '@/constants/site'
import { cn } from '@/lib/cn'

export interface BrandMarkProps {
  className?: string
  /** 显示在名称右侧的版本号小标（如 Admin 侧栏） */
  version?: string
}

/** 跨页面品牌锁定：Layers 图标块 + SITE.name，只消费既有语义令牌 */
export function BrandMark({ className, version }: BrandMarkProps) {
  return (
    <span className={cn('inline-flex min-w-0 items-center gap-2.5', className)}>
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent text-on-accent">
        <Layers aria-hidden className="size-4" />
      </span>
      <span className="truncate font-display text-sm font-semibold tracking-tight">{SITE.name}</span>
      {version ? (
        <span className="ml-auto shrink-0 rounded-sm bg-well px-1.5 py-0.5 font-mono text-xs text-ink-muted">
          v{version}
        </span>
      ) : null}
    </span>
  )
}
