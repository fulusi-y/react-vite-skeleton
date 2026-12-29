import { RotateCcw } from 'lucide-react'
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SITE } from '@/constants/site'

interface SettingsViewProps {
  projectCount: number
  activityCount: number
  onReset: () => void
}

const cardClass =
  'min-w-0 rounded-xl border border-admin-line bg-admin-surface shadow-admin-card dark:shadow-admin-top'

/** 设置视图：外观（主题 / 明暗 / 动效）、示例数据与会话说明；外观 Dialog 仍是侧栏的快捷入口 */
export function SettingsView({ projectCount, activityCount, onReset }: SettingsViewProps) {
  return (
    <div className="mt-6 grid gap-5">
      <section aria-labelledby="settings-appearance-title" className={`${cardClass} p-4 sm:p-5`}>
        <h2
          id="settings-appearance-title"
          className="font-display text-base font-semibold tracking-tight"
        >
          外观与动效
        </h2>
        <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
          主题、明暗与动效偏好互相独立，修改立即生效并记在本机；切换主题时整页交叉淡化，而不是硬切。
        </p>
        <div className="mt-5">
          <ThemeSwitcher surface="admin" />
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section aria-labelledby="settings-data-title" className={`${cardClass} flex flex-col p-4 sm:p-5`}>
          <div className="flex items-center gap-2">
            <h2 id="settings-data-title" className="font-display text-base font-semibold tracking-tight">
              示例数据
            </h2>
            <Badge tone="neutral">仅当前会话</Badge>
          </div>
          <p className="mt-2 text-sm leading-6 text-admin-ink-muted">
            项目与活动保存在内存中，刷新页面即回到初始状态。重置会恢复 5 个示例项目与 5 条示例动态，并清空待撤销的删除。
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-admin-line pt-4">
            <div className="min-w-0">
              <dt className="text-xs text-admin-ink-muted">当前项目</dt>
              <dd className="mt-1 font-mono text-base font-medium tabular-nums text-admin-ink">
                {projectCount}
              </dd>
            </div>
            <div className="min-w-0 border-l border-admin-line pl-3">
              <dt className="text-xs text-admin-ink-muted">当前活动</dt>
              <dd className="mt-1 font-mono text-base font-medium tabular-nums text-admin-ink">
                {activityCount}
              </dd>
            </div>
          </dl>
          <div className="mt-5 pt-1 md:mt-auto md:pt-5">
            <Button variant="outline" size="sm" onClick={onReset}>
              <RotateCcw aria-hidden className="size-4" />
              重置示例数据
            </Button>
          </div>
        </section>

        <section aria-labelledby="settings-about-title" className={`${cardClass} p-4 sm:p-5`}>
          <h2 id="settings-about-title" className="font-display text-base font-semibold tracking-tight">
            关于这个骨架
          </h2>
          <dl className="mt-3 divide-y divide-admin-line border-y border-admin-line text-sm">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">版本</dt>
              <dd className="font-mono text-xs tabular-nums text-admin-ink">v{SITE.version}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">表面</dt>
              <dd className="text-admin-ink">Portal / Admin 两套令牌层</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-admin-ink-muted">构建校验</dt>
              <dd className="text-right font-mono text-xs text-admin-ink">
                check:themes · check:ui · tsc · vite build
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-5 text-admin-ink-muted">
            示例页面只演示结构与交互，接入业务时整体替换 pages 与 features 即可。
          </p>
        </section>
      </div>
    </div>
  )
}
