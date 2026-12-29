import type { CSSProperties } from 'react'
import { Archive, ArchiveRestore, ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { STATUS_META, type ActivityItem, type Project } from './adminData'

interface ProjectDetailProps {
  project: Project
  activities: readonly ActivityItem[]
  onBack: () => void
  onEdit: (project: Project) => void
  onToggleArchive: (project: Project) => void
  onDelete: (project: Project) => void
}

const cardClass =
  'rounded-xl border border-admin-line bg-admin-surface shadow-admin-card dark:shadow-admin-top'

/**
 * 项目详情：从列表行进入的区域切换。标题带与列表行相同的 view-transition-name，
 * 由 View Transition 做共享元素过渡；进度条用 transform 过渡，编辑后即时反映。
 */
export function ProjectDetail({
  project,
  activities,
  onBack,
  onEdit,
  onToggleArchive,
  onDelete,
}: ProjectDetailProps) {
  const statusMeta = STATUS_META[project.status]
  const archived = project.status === 'archived'
  const related = activities.filter((item) => item.target === project.name)

  return (
    <div className="mt-4 grid gap-5">
      <div>
        <Button variant="ghost" size="sm" onClick={onBack} className="-ml-2 text-admin-ink-muted">
          <ArrowLeft aria-hidden className="size-4" />
          返回项目列表
        </Button>
      </div>

      <section aria-labelledby="project-detail-title" className={`${cardClass} min-w-0 p-4 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-admin-ink-muted uppercase">项目详情</p>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <h2
                id="project-detail-title"
                style={{ viewTransitionName: `project-title-${project.id}` } as CSSProperties}
                className="font-display text-xl font-semibold tracking-tight text-admin-ink sm:text-2xl"
              >
                {project.name}
              </h2>
              <Badge tone={statusMeta.tone} dot>
                {statusMeta.label}
              </Badge>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-admin-ink-muted">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onEdit(project)}>
              <Pencil aria-hidden className="size-4" />
              编辑
            </Button>
            <Button variant="outline" size="sm" onClick={() => onToggleArchive(project)}>
              {archived ? (
                <ArchiveRestore aria-hidden className="size-4" />
              ) : (
                <Archive aria-hidden className="size-4" />
              )}
              {archived ? '恢复' : '归档'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(project)}
              className="text-admin-danger hover:bg-admin-danger-soft"
            >
              <Trash2 aria-hidden className="size-4" />
              删除
            </Button>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-admin-line pt-5 sm:grid-cols-3">
          <div className="min-w-0">
            <dt className="text-xs text-admin-ink-muted">负责人</dt>
            <dd className="mt-1 text-sm font-medium text-admin-ink">{project.owner}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-admin-ink-muted">最近更新</dt>
            <dd className="mt-1 text-sm font-medium text-admin-ink">{project.updatedAt}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-admin-ink-muted">进度</dt>
            <dd className="mt-1 flex items-center gap-3">
              <div
                role="progressbar"
                aria-label={`${project.name} 进度`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={project.progress}
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-admin-well"
              >
                <div
                  className="h-full origin-left rounded-full bg-admin-ink transition-transform duration-base ease-enter"
                  style={{ transform: `scaleX(${project.progress / 100})` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-admin-ink">
                {project.progress}%
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="project-activity-title" className={`${cardClass} min-w-0`}>
        <div className="border-b border-admin-line px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2">
            <h2
              id="project-activity-title"
              className="font-display text-base font-semibold tracking-tight"
            >
              项目动态
            </h2>
            <Badge tone="neutral">{related.length}</Badge>
          </div>
          <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
            只显示目标为「{project.name}」的示例动态；对该项目的操作会即时追加到最前。
          </p>
        </div>
        {related.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-admin-ink-muted sm:px-5">
            还没有与这个项目相关的动态。
          </p>
        ) : (
          <ol className="divide-y divide-admin-line">
            {related.map((item) => (
              <li key={item.id} className="flex gap-3 px-4 py-3.5 sm:px-5">
                <div className="min-w-0 flex-1">
                  <p className="wrap-anywhere text-sm leading-5 text-admin-ink">
                    <span className="font-medium">{item.actor}</span>
                    <span className="text-admin-ink-muted"> {item.action} </span>
                    <span className="font-medium">{item.target}</span>
                  </p>
                  <p className="mt-1 text-xs text-admin-ink-muted">{item.time}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}
