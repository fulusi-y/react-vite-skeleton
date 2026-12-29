import { AXES } from './modelContent'

/** 四条正交轴：每条只回答一个问题，值只从它们来；页面与组件不碰这些轴 */
export function AxisGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {AXES.map((axis) => (
        <article
          key={axis.id}
          className="flex min-w-0 flex-col rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top"
        >
          <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
            {axis.attribute}
          </p>
          <h3 className="mt-3 font-editorial text-2xl text-portal-ink">{axis.name}</h3>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${axis.name}取值`}>
            {axis.values.map((value) => (
              <li
                key={value.id}
                className="rounded-sm border border-portal-rule bg-portal-inset px-2 py-1 font-mono text-xs leading-none text-portal-ink"
              >
                {value.label}
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 text-xs leading-5">
            <div className="flex gap-2">
              <dt className="w-14 shrink-0 font-mono text-portal-ink-soft">谁定</dt>
              <dd className="min-w-0 text-portal-ink">{axis.decidedBy}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-14 shrink-0 font-mono text-portal-ink-soft">管什么</dt>
              <dd className="min-w-0 text-portal-ink">{axis.controls}</dd>
            </div>
          </dl>

          <p className="mt-4 border-t border-portal-rule pt-3 text-xs leading-5 text-portal-ink-soft">
            {axis.note}
          </p>
        </article>
      ))}
    </div>
  )
}
