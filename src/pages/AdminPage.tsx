import { useCallback, useRef, useState } from 'react'
import { ChevronRight, Palette, Plus, User } from 'lucide-react'
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher'
import { AppShell } from '@/components/layouts/AppShell'
import { Accordion } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { SearchField } from '@/components/ui/SearchField'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { SITE } from '@/constants/site'
import { MODES, THEMES } from '@/constants/theme'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import { withViewTransition } from '@/lib/motion'
import { ActivityView } from './admin/ActivityView'
import { ProjectDetail } from './admin/ProjectDetail'
import { ProjectFormDialog } from './admin/ProjectFormDialog'
import { ProjectList } from './admin/ProjectList'
import { SettingsView } from './admin/SettingsView'
import { StatusOverview } from './admin/StatusOverview'
import { UndoNotice } from './admin/UndoNotice'
import { WorkspaceSidebar } from './admin/WorkspaceSidebar'
import { WorkspaceTopbar } from './admin/WorkspaceTopbar'
import {
  FILTER_OPTIONS,
  GUIDE_ITEMS,
  INITIAL_ACTIVITY_ITEMS,
  INITIAL_PROJECTS,
  matchesProjectQuery,
  VIEW_DESCRIPTIONS,
  VIEW_LABELS,
  type ActivityItem,
  type Project,
  type ProjectEditor,
  type ProjectFilter,
  type ProjectFormValues,
  type ProjectStatus,
  type ViewId,
} from './admin/adminData'

const cardClass = 'rounded-xl border border-admin-line bg-admin-surface shadow-admin-card dark:shadow-admin-top'

interface PendingDelete {
  project: Project
  index: number
  key: string
}

/**
 * Admin 管理端（Operate）：固定侧栏 + 吸顶顶栏的高密度工作台示例。
 * 视图（概览 / 项目 / 活动 / 设置）与项目详情都在同一壳层内切换，经 View Transition 交叉淡化；
 * 项目详情标题与列表行共享元素。示例数据只保存在当前会话；接入业务时用真实页面整体替换本文件与 ./admin/ 示例目录。
 */
export function AdminPage() {
  useDocumentMeta({
    title: `管理端 | ${SITE.name}`,
    description:
      'Skeleton 示例管理端：用本地会话数据演示项目的新建、编辑、归档、撤销删除、详情、活动记录、搜索筛选与外观设置。',
    robots: 'noindex, nofollow',
  })

  const { theme, mode, resolvedMode } = useTheme()
  const [view, setView] = useState<ViewId>('overview')
  const [detailId, setDetailId] = useState<string | null>(null)
  const [projects, setProjects] = useState<Project[]>(() => [...INITIAL_PROJECTS])
  const [activities, setActivities] = useState<ActivityItem[]>(() => [...INITIAL_ACTIVITY_ITEMS])
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [query, setQuery] = useState('')
  const [appearanceOpen, setAppearanceOpen] = useState(false)
  const [editor, setEditor] = useState<ProjectEditor | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null)
  const primaryActionRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const projectSeqRef = useRef(0)
  const activitySeqRef = useRef(0)

  const currentTheme = THEMES.find((item) => item.id === theme) ?? THEMES[0]
  const palette = currentTheme.preview.admin[resolvedMode]
  const modeLabel = MODES.find((item) => item.value === mode)?.label ?? mode
  const activeNav: ViewId = detailId ? 'projects' : view
  const detailProject = detailId
    ? (projects.find((project) => project.id === detailId) ?? null)
    : null

  const logActivity = useCallback((action: string, target: string) => {
    activitySeqRef.current += 1
    const entry: ActivityItem = {
      id: `activity-${Date.now().toString(36)}-${activitySeqRef.current}`,
      actor: '我',
      action,
      target,
      time: '刚刚',
    }
    setActivities((previous) => [entry, ...previous])
  }, [])

  const visibleProjects = projects.filter((project) => {
    const matchesStatus = filter === 'all' || project.status === filter
    return matchesStatus && matchesProjectQuery(project, query)
  })
  const overviewProjects = projects.slice(0, 4)
  const visibleActivities = activities.slice(0, 5)
  const editingProject =
    editor?.mode === 'edit'
      ? (projects.find((project) => project.id === editor.projectId) ?? null)
      : null

  // 客户端视图 / 详情切换类似路由切换：滚回顶部并把焦点交给新视图标题
  const focusHeading = () => {
    window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      headingRef.current?.focus({ preventScroll: true })
    })
  }

  const handleNavigate = (next: ViewId) => {
    if (next === view && !detailId) return
    withViewTransition(() => {
      setDetailId(null)
      setView(next)
    })
    focusHeading()
  }

  const handleOpenDetail = (project: Project) => {
    withViewTransition(() => setDetailId(project.id))
    focusHeading()
  }

  const handleCloseDetail = () => {
    const previousId = detailId
    withViewTransition(() => setDetailId(null))
    window.requestAnimationFrame(() => {
      const trigger = previousId ? document.getElementById(`project-open-${previousId}`) : null
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
      else headingRef.current?.focus({ preventScroll: true })
    })
  }

  const openCreateDialog = () => setEditor({ mode: 'create' })
  const openEditDialog = (project: Project) =>
    setEditor({ mode: 'edit', projectId: project.id })

  const clearFilters = () => {
    setQuery('')
    setFilter('all')
    // 「清除筛选」按钮会随空态卸载，下一帧把焦点交给列表标题
    window.requestAnimationFrame(() => {
      document.getElementById('projects-title')?.focus()
    })
  }

  const handleSaveProject = (values: ProjectFormValues) => {
    if (editor?.mode === 'edit') {
      setProjects((previous) => {
        const current = previous.find((project) => project.id === editor.projectId)
        if (!current) return previous
        const updated: Project = {
          ...current,
          ...values,
          summary: values.summary || '暂无说明',
          updatedAt: '刚刚',
        }
        // 最近项目 = 按最近更新排序，因此更新后移到列表顶部
        return [updated, ...previous.filter((project) => project.id !== editor.projectId)]
      })
      logActivity('更新了', values.name)
      setAnnouncement(`已更新项目「${values.name}」`)
      const staysVisible =
        view !== 'projects' ||
        detailId !== null ||
        ((filter === 'all' || values.status === filter) && matchesProjectQuery(values, query))
      if (!staysVisible) {
        window.requestAnimationFrame(() => primaryActionRef.current?.focus())
      }
    } else {
      projectSeqRef.current += 1
      const newProject: Project = {
        id: `project-${Date.now().toString(36)}-${projectSeqRef.current}`,
        owner: '我',
        updatedAt: '刚刚',
        ...values,
        summary: values.summary || '暂无说明',
      }
      setProjects((previous) => [newProject, ...previous])
      setFilter('all')
      setQuery('')
      logActivity('创建了', values.name)
      setAnnouncement(`已创建项目「${values.name}」`)
    }
    setEditor(null)
  }

  const handleToggleArchive = (project: Project) => {
    const nextStatus: ProjectStatus = project.status === 'archived' ? 'active' : 'archived'
    const updated: Project = { ...project, status: nextStatus, updatedAt: '刚刚' }
    setProjects((previous) => [
      updated,
      ...previous.filter((entry) => entry.id !== project.id),
    ])
    logActivity(nextStatus === 'archived' ? '归档了' : '恢复了', project.name)
    setAnnouncement(
      nextStatus === 'archived' ? `已归档「${project.name}」` : `已恢复「${project.name}」`,
    )
    const hiddenByFilter =
      view === 'projects' && !detailId && filter !== 'all' && filter !== nextStatus
    // 归档 / 恢复后不再符合当前筛选时，行被移除，焦点回退到页面主操作
    if (hiddenByFilter) {
      window.requestAnimationFrame(() => primaryActionRef.current?.focus())
    }
  }

  const handleDeleteProject = (project: Project) => {
    const index = projects.findIndex((entry) => entry.id === project.id)
    if (index < 0) return
    setProjects((previous) => previous.filter((entry) => entry.id !== project.id))
    if (detailId === project.id) setDetailId(null)
    activitySeqRef.current += 1
    setPendingDelete({
      project,
      index,
      key: `${project.id}-${Date.now().toString(36)}-${activitySeqRef.current}`,
    })
    logActivity('删除了', project.name)
    // 撤销条自带 role="status"，清空其它公告避免重复播报
    setAnnouncement('')
  }

  const handleUndoDelete = useCallback(() => {
    if (!pendingDelete) return
    const { project, index } = pendingDelete
    setProjects((previous) => {
      const next = [...previous]
      next.splice(Math.min(index, next.length), 0, project)
      return next
    })
    logActivity('恢复了', project.name)
    setPendingDelete(null)
    setAnnouncement(`已恢复项目「${project.name}」`)
    window.requestAnimationFrame(() => {
      const trigger = document.getElementById(`project-trigger-${project.id}`)
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus()
      } else {
        primaryActionRef.current?.focus()
      }
    })
  }, [logActivity, pendingDelete])

  const handleUndoExpire = useCallback(() => setPendingDelete(null), [])

  const handleResetDemo = () => {
    setProjects([...INITIAL_PROJECTS])
    setActivities([...INITIAL_ACTIVITY_ITEMS])
    setFilter('all')
    setQuery('')
    setPendingDelete(null)
    setDetailId(null)
    setAnnouncement('已重置示例数据')
  }

  const projectListHandlers = {
    onOpen: handleOpenDetail,
    onEdit: openEditDialog,
    onToggleArchive: handleToggleArchive,
    onDelete: handleDeleteProject,
  }

  return (
    <AppShell
      sidebarLabel="侧栏"
      sidebar={
        <WorkspaceSidebar
          view={activeNav}
          projectCount={projects.length}
          themeLabel={currentTheme.label}
          modeLabel={modeLabel}
          palette={palette}
          onNavigate={handleNavigate}
          onOpenAppearance={() => setAppearanceOpen(true)}
        />
      }
      header={
        <WorkspaceTopbar
          view={activeNav}
          onNavigate={handleNavigate}
          onOpenAppearance={() => setAppearanceOpen(true)}
        />
      }
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-8">
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        <UndoNotice
          notice={
            pendingDelete
              ? { key: pendingDelete.key, projectName: pendingDelete.project.name }
              : null
          }
          onUndo={handleUndoDelete}
          onExpire={handleUndoExpire}
        />

        <p className="mb-3 text-xs leading-5 text-admin-ink-muted lg:hidden">
          本地预览：示例数据仅保存在当前会话，刷新即重置。
        </p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1
              ref={headingRef}
              id="admin-view-title"
              tabIndex={-1}
              className="font-display text-2xl font-semibold tracking-tight outline-none sm:text-3xl"
            >
              {detailProject ? '项目详情' : VIEW_LABELS[view]}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-admin-ink-muted">
              {detailProject
                ? '查看项目详情、进度与相关动态；编辑、归档或删除后会即时反映到列表、概览与活动记录。'
                : VIEW_DESCRIPTIONS[view]}
            </p>
          </div>
          <Button ref={primaryActionRef} onClick={openCreateDialog}>
            <Plus aria-hidden className="size-4" />
            新建项目
          </Button>
        </div>

        {detailProject ? (
          <ProjectDetail
            project={detailProject}
            activities={activities}
            onBack={handleCloseDetail}
            onEdit={openEditDialog}
            onToggleArchive={handleToggleArchive}
            onDelete={handleDeleteProject}
          />
        ) : view === 'overview' ? (
          <>
            <div className="mt-6 min-w-0">
              <StatusOverview projects={projects} />
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
              <section
                aria-labelledby="recent-projects-title"
                className={cn(cardClass, 'flex min-w-0 flex-col')}
              >
                <div className="flex items-start justify-between gap-3 border-b border-admin-line px-4 py-4 sm:px-5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2
                        id="recent-projects-title"
                        className="font-display text-base font-semibold tracking-tight"
                      >
                        最近项目
                      </h2>
                      <Badge tone="neutral">{projects.length}</Badge>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
                      按最近更新排序的示例项目，点击名称进入详情，右侧菜单可直接编辑、归档或删除。
                    </p>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <ProjectList
                    projects={overviewProjects}
                    {...projectListHandlers}
                    emptyTitle="还没有项目"
                    emptyDescription="点击「新建项目」，创建第一条示例项目。"
                  />
                </div>

                <div className="mt-auto border-t border-admin-line px-4 py-3 sm:px-5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleNavigate('projects')}
                  >
                    查看全部项目
                    <ChevronRight aria-hidden className="size-4" />
                  </Button>
                </div>
              </section>

              <section
                aria-labelledby="activity-title"
                className={cn(cardClass, 'flex min-w-0 flex-col')}
              >
                <div className="border-b border-admin-line px-4 py-4 sm:px-5">
                  <h2
                    id="activity-title"
                    className="font-display text-base font-semibold tracking-tight"
                  >
                    最近活动
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
                    示例动态：本次会话内的操作，最新在前。
                  </p>
                </div>
                <ol className="flex-1 divide-y divide-admin-line">
                  {visibleActivities.map((item) => (
                    <li key={item.id} className="flex gap-3 px-4 py-3.5 sm:px-5">
                      <span
                        aria-hidden
                        className="grid size-8 shrink-0 place-items-center rounded-full border border-admin-line bg-admin-well text-xs font-medium text-admin-ink"
                      >
                        {item.actor === '我' ? (
                          <User className="size-4" />
                        ) : (
                          item.actor.slice(0, 1)
                        )}
                      </span>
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
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-admin-line px-4 py-3 sm:px-5">
                  <p className="text-xs text-admin-ink-muted">显示最近 5 条示例动态</p>
                  <Button variant="ghost" size="sm" onClick={() => handleNavigate('activity')}>
                    查看全部
                    <ChevronRight aria-hidden className="size-4" />
                  </Button>
                </div>
              </section>
            </div>

            <section
              aria-labelledby="guide-title"
              className={cn(cardClass, 'mt-5 min-w-0 p-4 sm:p-5')}
            >
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <h2
                    id="guide-title"
                    className="font-display text-base font-semibold tracking-tight"
                  >
                    模板使用说明
                  </h2>
                  <Badge tone="neutral">3 步</Badge>
                </div>
                <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
                  把骨架变成你的项目，通常只需要这三步。
                </p>
              </div>
              <Accordion
                ariaLabel="模板使用说明"
                headingAs="h3"
                defaultOpenId="identity"
                items={GUIDE_ITEMS}
              />
            </section>
          </>
        ) : view === 'projects' ? (
          <section aria-labelledby="projects-title" className={cn(cardClass, 'mt-6 min-w-0')}>
            <div className="flex flex-col gap-3 border-b border-admin-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex items-center gap-2">
                <h2
                  id="projects-title"
                  tabIndex={-1}
                  className="font-display text-base font-semibold tracking-tight outline-none"
                >
                  全部项目
                </h2>
                <Badge tone="neutral">{visibleProjects.length}</Badge>
              </div>
              <SearchField
                value={query}
                onChange={setQuery}
                placeholder="搜索项目名称或说明…"
                ariaLabel="搜索项目"
                className="w-full sm:w-64"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-admin-line px-4 py-2.5 sm:px-5">
              <SegmentedControl
                ariaLabel="按状态筛选项目"
                options={FILTER_OPTIONS}
                value={filter}
                onChange={setFilter}
                optionClassName="px-2 sm:px-3"
              />
              <p className="text-xs text-admin-ink-muted">
                显示{' '}
                <span className="font-mono tabular-nums text-admin-ink">{visibleProjects.length}</span>{' '}
                / {projects.length}
              </p>
            </div>

            {projects.length > 0 ? (
              <div className="hidden items-center gap-4 border-b border-admin-line px-5 py-2 text-xs font-medium text-admin-ink-muted md:grid md:grid-cols-[minmax(0,1fr)_84px_156px_32px]">
                <span>项目</span>
                <span>状态</span>
                <span>进度</span>
                <span className="sr-only">操作</span>
              </div>
            ) : null}

            <ProjectList
              projects={visibleProjects}
              {...projectListHandlers}
              emptyTitle={projects.length === 0 ? '还没有项目' : '没有匹配的项目'}
              emptyDescription={
                projects.length === 0
                  ? '点击「新建项目」创建第一条项目。'
                  : '换一个关键词，或清除当前的状态筛选。'
              }
              emptyAction={
                projects.length === 0 ? undefined : (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    清除筛选
                  </Button>
                )
              }
            />
          </section>
        ) : view === 'activity' ? (
          <ActivityView activities={activities} />
        ) : (
          <SettingsView
            projectCount={projects.length}
            activityCount={activities.length}
            onReset={handleResetDemo}
          />
        )}
      </div>

      <Dialog
        open={appearanceOpen}
        onOpenChange={setAppearanceOpen}
        title="外观设置"
        description="主题决定色温与主色，明暗只决定亮度方向，动效偏好独立；三者立即生效，切换主题时整页交叉淡化。"
        icon={<Palette aria-hidden className="size-4" />}
        size="lg"
        footer={<Button onClick={() => setAppearanceOpen(false)}>完成</Button>}
      >
        <ThemeSwitcher surface="admin" />
      </Dialog>

      <ProjectFormDialog
        open={editor !== null}
        mode={editor?.mode === 'edit' ? 'edit' : 'create'}
        initial={editingProject}
        onClose={() => setEditor(null)}
        onSubmit={handleSaveProject}
      />
    </AppShell>
  )
}
