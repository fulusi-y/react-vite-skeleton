import { MIGRATION } from './modelContent'

/** 旧 → 新：把同义词映射表收成一条词表；每行对应一次改名或一次收编 */
export function MigrationTable() {
  return (
    <div className="min-w-0">
      <div className="hidden gap-4 border-y border-portal-rule py-3 font-mono text-xs text-portal-ink-soft md:grid md:grid-cols-12">
        <span className="md:col-span-3">现在</span>
        <span className="md:col-span-5">问题</span>
        <span className="md:col-span-4">目标</span>
      </div>

      <ol className="divide-y divide-portal-rule border-y border-portal-rule md:border-t-0">
        {MIGRATION.map((row) => (
          <li key={row.from} className="grid gap-2 py-4 md:grid-cols-12 md:gap-4">
            <p className="min-w-0 font-mono text-xs leading-5 text-portal-ink md:col-span-3">
              <span className="mr-2 text-portal-ink-soft md:hidden">现在</span>
              {row.from}
            </p>
            <p className="min-w-0 text-sm leading-6 text-portal-ink-soft md:col-span-5">
              <span className="mr-2 font-mono text-xs text-portal-ink-soft md:hidden">问题</span>
              {row.issue}
            </p>
            <p className="min-w-0 text-sm leading-6 text-portal-ink md:col-span-4">
              <span className="mr-2 font-mono text-xs text-portal-ink-soft md:hidden">目标</span>
              {row.to}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-5 text-xs leading-5 text-portal-ink-soft">
        改完后，同义词映射表（paper → canvas、card → surface、rule → line）与三条补丁规则会一起消失：只剩一套槽位词表、两个语言的绑定，以及一条状态层不变量。
      </p>
    </div>
  )
}
