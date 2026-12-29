import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import type { Project, ProjectStatus } from './adminData'

const SEGMENTS: readonly {
  status: ProjectStatus
  label: string
  toneClassName: string
}[] = [
  { status: 'active', label: '进行中', toneClassName: 'bg-admin-chart-1' },
  { status: 'review', label: '待确认', toneClassName: 'bg-admin-chart-2' },
  { status: 'archived', label: '已归档', toneClassName: 'bg-admin-chart-3' },
]

/**
 * 非对称状态概览：主数字（进行中 N / 共 M）+ 真实比例分布条与图例 + 三个紧凑指标。
 * 数字随项目增删 / 状态变化补间；分布条仅做视觉辅助（aria-hidden），所有信息都有文字等价，不依赖颜色传达。
 */
export function StatusOverview({ projects }: { projects: readonly Project[] }) {
  const { reduced } = useMotion()
  const total = projects.length
  const counts: Record<ProjectStatus, number> = { active: 0, review: 0, archived: 0 }
  let progressSum = 0
  for (const project of projects) {
    counts[project.status] += 1
    progressSum += project.progress
  }
  const averageProgress = total > 0 ? Math.round(progressSum / total) : null

  const activeCount = useAnimatedNumber(counts.active, reduced) ?? 0
  const reviewCount = useAnimatedNumber(counts.review, reduced) ?? 0
  const archivedCount = useAnimatedNumber(counts.archived, reduced) ?? 0
  const averageDisplay = useAnimatedNumber(averageProgress, reduced)

  return (
    <section
      aria-labelledby="status-overview-title"
      className="min-w-0 rounded-xl border border-admin-line bg-admin-surface p-4 shadow-admin-card dark:shadow-admin-top sm:p-5"
    >
      <h2 id="status-overview-title" className="text-xs font-medium text-admin-ink-muted">
        状态概览
      </h2>

      <div className="mt-3 grid gap-5 md:grid-cols-2 md:items-end md:gap-8">
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-mono text-xl font-medium tracking-tight tabular-nums text-admin-ink sm:text-2xl">
              {activeCount}
            </span>
            <span className="text-sm font-medium text-admin-ink">进行中</span>
            <span className="text-xs text-admin-ink-muted">/ 共 {total} 个示例项目</span>
          </p>
          <p className="mt-1.5 text-xs leading-5 text-admin-ink-muted">
            {total === 0
              ? '还没有项目，创建后会在这里显示状态分布。'
              : '数字、比例条与图例都来自当前示例项目的真实状态。'}
          </p>
        </div>

        <div className="min-w-0">
          <div
            aria-hidden
            className="flex h-2 w-full gap-1 overflow-hidden rounded-full bg-admin-well"
          >
            {SEGMENTS.map((segment) => {
              const count = counts[segment.status]
              if (count === 0) return null
              return (
                <span
                  key={segment.status}
                  className={cn('h-full min-w-0 basis-0 rounded-full', segment.toneClassName)}
                  style={{ flexGrow: count }}
                />
              )
            })}
          </div>
          <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-admin-ink-muted">
            {SEGMENTS.map((segment) => (
              <li key={segment.status} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className={cn('size-2 shrink-0 rounded-full', segment.toneClassName)}
                />
                {segment.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-admin-line pt-4">
        <div className="min-w-0">
          <p className="text-xs text-admin-ink-muted">待确认</p>
          <p className="mt-1 font-mono text-base font-medium tabular-nums text-admin-ink sm:text-lg">
            {reviewCount}
          </p>
        </div>
        <div className="min-w-0 border-l border-admin-line pl-3 sm:pl-4">
          <p className="text-xs text-admin-ink-muted">已归档</p>
          <p className="mt-1 font-mono text-base font-medium tabular-nums text-admin-ink sm:text-lg">
            {archivedCount}
          </p>
        </div>
        <div className="min-w-0 border-l border-admin-line pl-3 sm:pl-4">
          <p className="text-xs text-admin-ink-muted">平均进度</p>
          <p className="mt-1 font-mono text-base font-medium tabular-nums text-admin-ink sm:text-lg">
            {averageDisplay === null ? '—' : `${averageDisplay}%`}
          </p>
        </div>
      </div>
    </section>
  )
}
