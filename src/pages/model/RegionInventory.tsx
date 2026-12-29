interface InventoryRow {
  region: string
  surface: string
  kind: string
  task: string
  fallback: string
  mechanism: string
  points: readonly string[]
  roles: readonly string[]
}

/** 本页自身的区域清单：每一区都走「内容类型 → 形态 → 借卡 / 母题 → 角色」，不是先写 HTML 再补理由 */
const ROWS: readonly InventoryRow[] = [
  {
    region: '#hero 首屏',
    surface: 'Persuade',
    kind: '首屏 / 宣言',
    task: '第一印象',
    fallback: '居中大标题 + 双按钮',
    mechanism: '编辑式大字 + 分段揭示 + 事实行',
    points: ['provence-serif-editorial-hero', '母题 01 / 05 / 25'],
    roles: ['canvas', 'ink', 'accent-text', 'highlight', 'display-font'],
  },
  {
    region: '#chain 决策链',
    surface: 'Persuade',
    kind: '规范 / 规则 / 参数',
    task: '定位 + 核对',
    fallback: '两列 dl',
    mechanism: '八层叠栈 + 联动面板（tablist）+ 守护规则',
    points: ['teepin-portapu-stack-promises', 'heron-banchi-pattern-audit', '母题 31'],
    roles: ['panel', 'inset', 'line', 'ink', 'accent-text', 'state-selected'],
  },
  {
    region: '#roles 槽位词表',
    surface: 'Persuade',
    kind: '规范 / 清单',
    task: '对照 + 定位',
    fallback: '长表格',
    mechanism: '分段筛选 + 分组卡片 + 发丝列表 + 来源计数',
    points: ['crevo-qiongtong-cobalt-wireframe-ledger', '母题 22 / 09'],
    roles: ['panel', 'inset', 'line', 'ink-muted', 'accent-text'],
  },
  {
    region: '#values 色值矩阵',
    surface: 'Persuade',
    kind: '数据表 / 对照',
    task: '对照',
    fallback: '三线表',
    mechanism: '主题行卡 + 四格色板 + 图例',
    points: ['goodgarms-borderless-value-matrix', '母题 12 / 15'],
    roles: ['canvas', 'panel', 'inset', 'accent'],
  },
  {
    region: '#regions 设计点检索',
    surface: 'Persuade',
    kind: '搜索 / 筛选 / 结果',
    task: '缩小范围 + 定位',
    fallback: '下拉 + 列表',
    mechanism: '分段 + 单选组 + 联动结果面板',
    points: ['northeasttomato-sku-catalog-grid', '母题 22 / 19'],
    roles: ['field', 'panel', 'inset', 'state-selected', 'focus'],
  },
  {
    region: '#migration 迁移',
    surface: 'Persuade',
    kind: '数据表 / 台账',
    task: '对照',
    fallback: '三线表',
    mechanism: '三列响应式行 + 移动端标签',
    points: ['heron-gongdu-budget-ledger', '母题 15 / 19'],
    roles: ['line', 'ink', 'ink-muted'],
  },
]

/** 本页区域清单：证明设计点被检索、被借用、最终落到角色，而不是定义完就闲置 */
export function RegionInventory() {
  return (
    <div className="min-w-0">
      <div className="hidden gap-4 border-y border-portal-rule py-3 font-mono text-xs text-portal-ink-soft md:grid md:grid-cols-12">
        <span className="md:col-span-3">区域 · 任务类型 / 内容类型 / 任务</span>
        <span className="md:col-span-5">默认实现 → 选定机制 · 借用的设计点</span>
        <span className="md:col-span-4">落到角色</span>
      </div>

      <ol className="divide-y divide-portal-rule border-y border-portal-rule md:border-t-0">
        {ROWS.map((row) => (
          <li key={row.region} className="grid gap-3 py-4 md:grid-cols-12 md:gap-4">
            <div className="min-w-0 md:col-span-3">
              <p className="font-mono text-xs leading-5 text-portal-ink">{row.region}</p>
              <p className="mt-1 text-xs leading-5 text-portal-ink-soft">
                {row.surface} · {row.kind} · {row.task}
              </p>
            </div>
            <div className="min-w-0 md:col-span-5">
              <p className="text-sm leading-6 text-portal-ink-soft">
                <span className="font-mono text-xs">默认</span> {row.fallback} →{' '}
                <span className="text-portal-ink">{row.mechanism}</span>
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {row.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-sm border border-portal-rule bg-portal-inset px-2 py-1 font-mono text-xs leading-none whitespace-nowrap text-portal-ink"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 md:col-span-4">
              <ul className="flex flex-wrap gap-1.5">
                {row.roles.map((role) => (
                  <li
                    key={role}
                    className="rounded-sm border border-portal-rule bg-portal-card px-2 py-1 font-mono text-xs leading-none whitespace-nowrap text-portal-ink-soft"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-5 text-xs leading-5 text-portal-ink-soft">
        这张清单就是 Stage 3 第一步的 Region Inventory：每个区域先写画像（任务类型 / 内容类型 / 任务），再写「默认实现 → 选定机制」，再写借了哪张卡、哪条母题，最后落到哪些角色。没有卡可借时按无卡兜底协议合成，不退回默认 HTML。
      </p>
    </div>
  )
}
