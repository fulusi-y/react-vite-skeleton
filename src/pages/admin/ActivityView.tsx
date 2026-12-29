import { History, User } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'
import type { ActivityItem } from './adminData'

interface ActivityViewProps {
  activities: readonly ActivityItem[]
}

/**
 * 全部活动：按时间倒序的完整记录。新追加的条目通过 FLIP 淡入上移，
 * 已存在的条目在新记录插入后平滑下移。
 */
export function ActivityView({ activities }: ActivityViewProps) {
  const { reduced } = useMotion()
  const orderKey = activities.map((item) => item.id).join('|')
  const listRef = useFlip<HTMLOListElement>([orderKey], reduced)

  return (
    <section
      aria-labelledby="activity-log-title"
      className="mt-6 min-w-0 rounded-xl border border-admin-line bg-admin-surface shadow-admin-card dark:shadow-admin-top"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-admin-line px-4 py-4 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 id="activity-log-title" className="font-display text-base font-semibold tracking-tight">
              全部活动
            </h2>
            <Badge tone="neutral">{activities.length}</Badge>
          </div>
          <p className="mt-1 text-xs leading-5 text-admin-ink-muted">
            本次会话内的全部操作，最新在前；新建、编辑、归档、删除与恢复都会追加到这里。
          </p>
        </div>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-admin-line bg-admin-well text-admin-ink-muted"
        >
          <History className="size-4" />
        </span>
      </div>

      {activities.length === 0 ? (
        <p className="px-4 py-10 text-center text-sm text-admin-ink-muted sm:px-5">
          还没有任何活动，试着新建或编辑一个项目。
        </p>
      ) : (
        <ol ref={listRef} className="divide-y divide-admin-line">
          {activities.map((item) => (
            <li key={item.id} data-flip-id={item.id} className="flex gap-3 px-4 py-3.5 sm:px-5">
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full border border-admin-line bg-admin-well text-xs font-medium text-admin-ink"
              >
                {item.actor === '我' ? <User className="size-4" /> : item.actor.slice(0, 1)}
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
      )}
    </section>
  )
}
