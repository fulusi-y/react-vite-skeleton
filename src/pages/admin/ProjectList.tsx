import type { CSSProperties, ReactNode } from 'react'
import {
  Archive,
  ArchiveRestore,
  Inbox,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'
import { STATUS_META, type Project } from './adminData'

interface ProjectListProps {
  projects: readonly Project[]
  onOpen: (project: Project) => void
  onEdit: (project: Project) => void
  onToggleArchive: (project: Project) => void
  onDelete: (project: Project) => void
  emptyTitle: string
  emptyDescription: string
  emptyAction?: ReactNode
}

/**
 * 项目列表：移动端信息 + 菜单在上、进度在下；md 起为四列网格。
 * 行内菜单向右展开，所在卡片不能加 overflow-hidden，否则浮层会被裁切。
 * 增删 / 筛选 / 归档后行位置变化由 useFlip 做 FLIP 平移；项目名带 view-transition-name，进入详情时与详情标题共享元素。
 */
export function ProjectList({
  projects,
  onOpen,
  onEdit,
  onToggleArchive,
  onDelete,
  emptyTitle,
  emptyDescription,
  emptyAction,
}: ProjectListProps) {
  const { reduced } = useMotion()
  const orderKey = projects.map((project) => project.id).join('|')
  const listRef = useFlip<HTMLUListElement>([orderKey], reduced)

  if (projects.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
        <span className="grid size-10 place-items-center rounded-lg border border-admin-line bg-admin-well text-admin-ink-muted">
          <Inbox aria-hidden className="size-5" />
        </span>
        <p className="mt-3 text-sm font-medium text-admin-ink">{emptyTitle}</p>
        <p className="mt-1 max-w-xs text-xs leading-5 text-admin-ink-muted">{emptyDescription}</p>
        {emptyAction ? <div className="mt-4">{emptyAction}</div> : null}
      </div>
    )
  }

  return (
    <ul ref={listRef} className="divide-y divide-admin-line">
      {projects.map((project) => {
        const statusMeta = STATUS_META[project.status]
        const archived = project.status === 'archived'
        return (
          <li
            key={project.id}
            data-flip-id={project.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-3 rounded-b-xl px-4 py-4 transition-colors duration-fast hover:bg-admin-subtle sm:px-5 md:grid-cols-[minmax(0,1fr)_84px_156px_32px] md:items-center md:gap-4 md:py-3.5"
          >
            {/* 行内可能含 *-soft 状态徽标：悬停只能用 bg-admin-subtle，不能用 bg-admin-selected（允许配对矩阵） */}
            <div className="min-w-0 md:col-start-1 md:row-start-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  id={`project-open-${project.id}`}
                  title={project.name}
                  onClick={() => onOpen(project)}
                  style={{ viewTransitionName: `project-title-${project.id}` } as CSSProperties}
                  className="min-w-0 rounded-sm text-left text-sm font-medium wrap-anywhere text-admin-ink underline-offset-4 hover:underline focus-visible:underline md:truncate"
                >
                  {project.name}
                </button>
                <Badge tone={statusMeta.tone} dot className="md:hidden">
                  {statusMeta.label}
                </Badge>
              </div>
              <p
                title={project.summary}
                className="mt-0.5 min-w-0 text-xs leading-5 wrap-anywhere text-admin-ink-muted md:truncate"
              >
                {project.summary}
              </p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-admin-ink-muted md:mt-1">
                <span>负责人 {project.owner}</span>
                <span aria-hidden>·</span>
                <span>更新于 {project.updatedAt}</span>
              </p>
            </div>

            <div className="hidden md:col-start-2 md:row-start-1 md:block">
              <Badge tone={statusMeta.tone} dot>
                {statusMeta.label}
              </Badge>
            </div>

            <div className="col-span-2 flex items-center gap-3 md:col-span-1 md:col-start-3 md:row-start-1">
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
              <span className="w-9 shrink-0 text-right font-mono text-xs tabular-nums text-admin-ink-muted">
                {project.progress}%
              </span>
            </div>

            <div className="col-start-2 row-start-1 justify-self-end md:col-start-4 md:row-start-1">
              <DropdownMenu>
                <DropdownMenuTrigger
                  id={`project-trigger-${project.id}`}
                  variant="ghost"
                  size="icon"
                  aria-label={`${project.name} 操作`}
                  className="text-admin-ink-muted"
                >
                  <MoreHorizontal aria-hidden className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>项目操作</DropdownMenuLabel>
                  <DropdownMenuItem
                    icon={<Pencil aria-hidden className="size-4" />}
                    onSelect={() => onEdit(project)}
                  >
                    编辑项目
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    icon={
                      archived ? (
                        <ArchiveRestore aria-hidden className="size-4" />
                      ) : (
                        <Archive aria-hidden className="size-4" />
                      )
                    }
                    onSelect={() => onToggleArchive(project)}
                  >
                    {archived ? '恢复项目' : '归档项目'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    tone="danger"
                    icon={<Trash2 aria-hidden className="size-4" />}
                    onSelect={() => onDelete(project)}
                  >
                    删除项目
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
