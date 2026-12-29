const SWATCHES = [
  { token: 'paper', role: '纸面底', className: 'bg-portal-paper' },
  { token: 'card', role: '卡片', className: 'bg-portal-card' },
  { token: 'inset', role: '凹槽', className: 'bg-portal-inset' },
  { token: 'wash', role: '选中底', className: 'bg-portal-wash' },
  { token: 'inverse', role: '反白带', className: 'bg-portal-inverse' },
  { token: 'brand', role: '品牌', className: 'bg-portal-brand' },
  { token: 'highlight', role: '高亮', className: 'bg-portal-highlight' },
  { token: 'ink', role: '墨字', className: 'bg-portal-ink' },
] as const

const FONTS = [
  { name: 'Fraunces', role: '编辑体标题', sample: '两种设计语言 Aa', className: 'font-editorial' },
  { name: 'Inter', role: '界面正文', sample: '纸面、品牌与高亮 0123', className: 'font-sans' },
  { name: 'JetBrains Mono', role: '数字与代码', sample: 'portal-paper', className: 'font-mono' },
] as const

const RADII = [
  { token: 'radius-sm', label: '6', className: 'rounded-sm' },
  { token: 'radius-md', label: '10', className: 'rounded-md' },
  { token: 'radius-lg', label: '16', className: 'rounded-lg' },
  { token: 'radius-xl', label: '24', className: 'rounded-xl' },
] as const

/**
 * Portal 首屏的只读令牌标本：只展示 Portal 自己的词表（paper / card / inset / brand / highlight / 编辑体 / 圆角），
 * 随主题与明暗即时变化；不借用 Admin 的 canvas / sidebar / well 色阶。
 */
export function TokenSpecimen() {
  return (
    <aside
      aria-label="Portal 令牌标本（只读）"
      className="rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-float dark:shadow-portal-top sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
          Portal 令牌标本
        </p>
        <code className="font-mono text-xs text-portal-ink-soft">portal-*</code>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3.5 sm:grid-cols-4 sm:gap-3">
        {SWATCHES.map((item) => (
          <div key={item.token} className="min-w-0">
            <span
              aria-hidden
              className={`block h-5 w-full rounded-sm border border-portal-rule ${item.className}`}
            />
            <code
              className="mt-1.5 block truncate font-mono text-xs text-portal-ink"
              title={item.token}
            >
              {item.token}
            </code>
            <span className="block text-xs text-portal-ink-soft">{item.role}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-portal-rule pt-4">
        <p className="font-mono text-portal-eyebrow text-portal-ink-soft uppercase">字体</p>
        <ul className="mt-3 space-y-2">
          {FONTS.map((item) => (
            <li key={item.name} className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className={`text-base text-portal-ink ${item.className}`}>{item.sample}</span>
              <span className="font-mono text-xs text-portal-ink-soft">{item.name}</span>
              <span className="text-xs text-portal-ink-soft">{item.role}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-portal-rule pt-4">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Portal 软底徽标">
          <span className="inline-flex h-5 items-center rounded-sm bg-portal-brand-soft px-1.5 text-xs font-medium text-portal-brand-ink">
            品牌浅底
          </span>
          <span className="inline-flex h-5 items-center rounded-sm bg-portal-highlight-soft px-1.5 text-xs font-medium text-portal-highlight">
            高亮浅底
          </span>
          <span className="inline-flex h-5 items-center rounded-sm bg-portal-inset px-1.5 text-xs font-medium text-portal-ink-soft">
            中性
          </span>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Portal 圆角档位">
          {RADII.map((item) => (
            <span key={item.token} className="inline-flex items-center gap-1" title={item.token}>
              <span
                aria-hidden
                className={`size-4 border border-portal-rule-strong bg-portal-paper ${item.className}`}
              />
              <span className="font-mono text-xs text-portal-ink-soft">{item.label}</span>
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}
