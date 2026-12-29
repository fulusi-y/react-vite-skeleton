import { AREAS } from './modelContent'

/** 区域 → 语言：区域是应用层的概念，它选语言；页面里不再出现语言名，只出现角色 */
export function AreaMap() {
  return (
    <div className="min-w-0">
      <div className="grid gap-4 md:grid-cols-2">
        {AREAS.map((area) => (
          <article
            key={area.id}
            className="flex min-w-0 flex-col rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                {area.prefix}
              </p>
              <span className="rounded-sm border border-portal-rule-strong bg-portal-wash px-2 py-1 font-mono text-xs leading-none text-portal-ink">
                {area.language}
              </span>
            </div>
            <h3 className="mt-3 font-editorial text-2xl text-portal-ink">{area.id}</h3>

            <dl className="mt-4 space-y-2 text-sm leading-6">
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-mono text-xs leading-6 text-portal-ink-soft">
                  语言
                </dt>
                <dd className="min-w-0 text-portal-ink">
                  {area.language} · {area.languageLabel}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-mono text-xs leading-6 text-portal-ink-soft">
                  布局
                </dt>
                <dd className="min-w-0 text-portal-ink">{area.layout}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-mono text-xs leading-6 text-portal-ink-soft">
                  元信息
                </dt>
                <dd className="min-w-0 font-mono text-xs leading-6 text-portal-ink">{area.robots}</dd>
              </div>
            </dl>

            <p className="mt-4 border-t border-portal-rule pt-3 text-xs leading-5 text-portal-ink-soft">
              {area.example}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-5 border-t border-portal-rule pt-4 text-xs leading-5 text-portal-ink-soft">
        一个项目可以只用一种语言：纯官网只用 editorial，纯后台只用 workbench。区域表是应用层唯一的来源，页面与共享组件都不需要知道自己落在哪个区域。
      </p>
    </div>
  )
}
