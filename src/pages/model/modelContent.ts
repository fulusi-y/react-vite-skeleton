import { THEMES } from '@/constants/theme'

/* 设计模型页的全部文案与数据：页面与子组件只负责呈现，不在这里之外散落常量 */

export type ChainScope = 'global' | 'page'

export interface ChainLayer {
  id: string
  index: string
  name: string
  scope: ChainScope
  /** 这一层只回答的一个设计师问题 */
  question: string
  decidedBy: string
  decides: string
  example: string
  /** 下层能否改写这一层的决定 */
  override: string
}

export const SCOPE_LABEL: Record<ChainScope, string> = {
  global: '全局绑定',
  page: '页面内决策',
}

export const CHAIN_LAYERS: readonly ChainLayer[] = [
  {
    id: 'voice',
    index: '01',
    name: '气质',
    scope: 'global',
    question: '这个区域什么性格？',
    decidedBy: '项目按区域定',
    decides: '字体、圆角、阴影、动效节奏、状态层比例',
    example: 'editorial（编辑式）/ workbench（工作台）',
    override: '只能换一种语言，不能局部改值',
  },
  {
    id: 'hue',
    index: '02',
    name: '色相',
    scope: 'global',
    question: '什么色相与色温？',
    decidedBy: '用户或产品定',
    decides: '中性色温、主色色相、状态色相',
    example: '三套主题（见下一节）',
    override: '切换主题，不改语言与明暗',
  },
  {
    id: 'mode',
    index: '03',
    name: '明暗',
    scope: 'global',
    question: '亮还是暗？',
    decidedBy: '用户或系统定',
    decides: '只决定亮度方向',
    example: 'light / dark / system',
    override: '独立存储，不随主题切换',
  },
  {
    id: 'area',
    index: '04',
    name: '区域',
    scope: 'global',
    question: '这是哪个区域？',
    decidedBy: '应用层区域表',
    decides: '选哪种语言、用什么外壳、页面元信息',
    example: 'site（/）→ editorial；console（/admin）→ workbench',
    override: '页面不能自己换语言',
  },
  {
    id: 'place',
    index: '05',
    name: '位置',
    scope: 'page',
    question: '这块是面板、凹槽还是浮层？',
    decidedBy: '页面或组件作者',
    decides: '选一个位置角色',
    example: 'canvas / panel / raised / inset / field',
    override: '只选角色，不改值',
  },
  {
    id: 'element',
    index: '06',
    name: '元素',
    scope: 'page',
    question: '它是正文、主操作还是边框？',
    decidedBy: '组件作者',
    decides: '选前景、动作或边界角色',
    example: 'ink / accent / line / focus',
    override: '只选角色，不改值',
  },
  {
    id: 'state',
    index: '07',
    name: '状态',
    scope: 'page',
    question: '悬停、选中、聚焦、禁用？',
    decidedBy: '组件作者',
    decides: '叠状态层，或切显式状态令牌',
    example: 'state-hover / state-selected / accent-hover',
    override: '相对宿主，不占位置',
  },
  {
    id: 'content',
    index: '08',
    name: '内容',
    scope: 'page',
    question: '图表与数据用什么色？',
    decidedBy: '内容本身',
    decides: '内容色与遮罩',
    example: 'chart-1..5 / scrim',
    override: '不锁死在一个语言里',
  },
]

export interface AxisSpec {
  id: string
  name: string
  attribute: string
  values: readonly { id: string; label: string }[]
  decidedBy: string
  controls: string
  note: string
}

export const AXES: readonly AxisSpec[] = [
  {
    id: 'language',
    name: '视觉语言',
    attribute: 'data-language',
    values: [
      { id: 'editorial', label: 'editorial 编辑式' },
      { id: 'workbench', label: 'workbench 工作台' },
    ],
    decidedBy: '项目按区域定',
    controls: '字体、圆角、阴影、动效节奏、状态层比例',
    note: '一个项目可以只用一种语言；同一语言下所有页面共享同一套结构决策。',
  },
  {
    id: 'theme',
    name: '配色',
    attribute: 'data-theme',
    values: THEMES.map((theme) => ({ id: theme.id, label: `${theme.label} · ${theme.hint}` })),
    decidedBy: '用户或产品定',
    controls: '中性色温、主色色相、状态色相',
    note: '同一主题在两个语言各有一套完整色值，不是同一张色卡。',
  },
  {
    id: 'mode',
    name: '明暗',
    attribute: '.dark',
    values: [
      { id: 'light', label: 'light 浅色' },
      { id: 'dark', label: 'dark 深色' },
      { id: 'system', label: 'system 跟随系统' },
    ],
    decidedBy: '用户或系统定',
    controls: '只决定亮度方向',
    note: '与主题分开存储；切换主题不改变明暗，切换明暗不改变主题。',
  },
  {
    id: 'motion',
    name: '动效偏好',
    attribute: 'data-motion',
    values: [
      { id: 'system', label: 'system 跟随系统' },
      { id: 'reduced', label: 'reduced 减弱' },
    ],
    decidedBy: '用户或系统定',
    controls: '去位移、滚动揭示与长过渡',
    note: '横切全部八层：减弱时内容落到终态，不改变任何角色与值。',
  },
]

export type Dialect = 'editorial' | 'workbench'

export interface RoleSlot {
  name: string
  note: string
  dialect?: Dialect
}

export interface RoleGroup {
  id: string
  layer: string
  name: string
  slots: readonly RoleSlot[]
}

export const ROLE_GROUPS: readonly RoleGroup[] = [
  {
    id: 'place',
    layer: '第 5 层 · 位置',
    name: '位置角色',
    slots: [
      { name: 'canvas', note: '页面底' },
      { name: 'panel', note: '卡片 / 面板' },
      { name: 'raised', note: '浮层' },
      { name: 'inset', note: '凹槽 / 底轨' },
      { name: 'field', note: '输入底' },
    ],
  },
  {
    id: 'ink',
    layer: '第 6 层 · 元素',
    name: '文字角色',
    slots: [
      { name: 'ink', note: '正文' },
      { name: 'ink-muted', note: '次要文字' },
      { name: 'on-accent', note: '主操作上的文字' },
      { name: 'on-danger', note: '危险实底上的文字' },
    ],
  },
  {
    id: 'line',
    layer: '第 6 层 · 元素',
    name: '线',
    slots: [
      { name: 'line', note: '发丝线' },
      { name: 'line-strong', note: '控件 / 强描边' },
      { name: 'focus', note: '焦点环' },
    ],
  },
  {
    id: 'accent',
    layer: '第 6 层 · 元素',
    name: '主色',
    slots: [
      { name: 'accent', note: '主操作实底' },
      { name: 'accent-hover', note: '主操作悬停' },
      { name: 'accent-text', note: '主色文字与链接' },
    ],
  },
  {
    id: 'status',
    layer: '第 6 层 · 元素',
    name: '状态色',
    slots: [
      { name: 'success', note: '成功' },
      { name: 'warning', note: '警告' },
      { name: 'danger', note: '危险 / 错误' },
      { name: 'danger-hover', note: '危险悬停' },
      { name: 'info', note: '信息' },
    ],
  },
  {
    id: 'content',
    layer: '第 8 层 · 内容',
    name: '内容色',
    slots: [
      { name: 'chart-1', note: '图表 1' },
      { name: 'chart-2', note: '图表 2' },
      { name: 'chart-3', note: '图表 3' },
      { name: 'chart-4', note: '图表 4' },
      { name: 'chart-5', note: '图表 5' },
      { name: 'scrim', note: '遮罩' },
    ],
  },
  {
    id: 'state',
    layer: '第 7 层 · 状态',
    name: '状态层',
    slots: [
      { name: 'state-hover', note: '悬停层（叠在宿主上）' },
      { name: 'state-selected', note: '选中层（叠在宿主上）' },
    ],
  },
  {
    id: 'structure',
    layer: '第 1 层 · 气质',
    name: '结构参数',
    slots: [
      { name: 'display-font', note: '标题字体' },
      { name: 'radius-sm', note: '圆角 1 档' },
      { name: 'radius-md', note: '圆角 2 档' },
      { name: 'radius-lg', note: '圆角 3 档' },
      { name: 'radius-xl', note: '圆角 4 档' },
      { name: 'elevation-card', note: '卡片阴影' },
      { name: 'elevation-float', note: '浮层阴影' },
      { name: 'elevation-top', note: '暗色顶边' },
      { name: 'duration-fast', note: '反馈时长' },
      { name: 'duration-base', note: '连续时长' },
      { name: 'duration-slow', note: '切换时长' },
      { name: 'duration-reveal', note: '揭示时长' },
      { name: 'stagger', note: '分段延迟' },
      { name: 'distance', note: '位移距离' },
      { name: 'ease-enter', note: '入场曲线' },
      { name: 'ease-exit', note: '退场曲线' },
    ],
  },
  {
    id: 'dialect',
    layer: '方言 · 只加不改名',
    name: '方言角色',
    slots: [
      { name: 'highlight', note: '眉题 / 序号 / 强调', dialect: 'editorial' },
      { name: 'inverse', note: '反白收尾带', dialect: 'editorial' },
      { name: 'on-inverse', note: '反白带上的文字', dialect: 'editorial' },
      { name: 'inverse-rule', note: '反白带上的线', dialect: 'editorial' },
      { name: 'sidebar', note: '侧栏底', dialect: 'workbench' },
    ],
  },
]

/** 实现参数：留在语言内部，不对设计师暴露成设计点 */
export const EXCLUDED_SLOTS: readonly { name: string; note: string }[] = [
  { name: 'soft-mix', note: '软底混合比例' },
  { name: 'state-mix', note: '状态层混合比例' },
]

const dialectGroup = ROLE_GROUPS.find((group) => group.id === 'dialect')

export const CANONICAL_COUNT = ROLE_GROUPS.filter((group) => group.id !== 'dialect').reduce(
  (total, group) => total + group.slots.length,
  0,
)

export const DIALECT_COUNT = dialectGroup?.slots.length ?? 0

/** 2 语言 × 主题数 × 2 明暗 */
export const VALUE_GROUP_COUNT = 2 * THEMES.length * 2

export interface AreaSpec {
  id: string
  prefix: string
  language: Dialect
  languageLabel: string
  layout: string
  robots: string
  example: string
}

export const AREAS: readonly AreaSpec[] = [
  {
    id: 'site',
    prefix: '/',
    language: 'editorial',
    languageLabel: '编辑式',
    layout: '编辑式壳层：页头 / 分区导航 / 收尾带 / 页脚',
    robots: 'index, follow',
    example: '当前示例：Portal 门户页',
  },
  {
    id: 'console',
    prefix: '/admin',
    language: 'workbench',
    languageLabel: '工作台',
    layout: 'AppShell：侧栏 / 吸顶顶栏 / 主区',
    robots: 'noindex, nofollow',
    example: '当前示例：Admin 管理端',
  },
]

export interface MigrationRow {
  from: string
  issue: string
  to: string
}

export const MIGRATION: readonly MigrationRow[] = [
  {
    from: 'data-surface / SurfaceId',
    issue: '一词四义：视觉语言、页面区域、令牌作用域，还与 --surface 撞名',
    to: 'data-language / LanguageId = editorial | workbench',
  },
  {
    from: '区域判定散在三处',
    issue: 'router 按路径算、页面自己声明、AppShell 硬编码，三处可以漂移',
    to: '应用层区域表，唯一来源；区域选语言',
  },
  {
    from: 'portal.css / admin.css',
    issue: '以场所命名，项目没有门户或后台时名字落空',
    to: 'languages/editorial.css / workbench.css',
  },
  {
    from: '--portal-* / --admin-* 两套词表',
    issue: '同义词表 + 退化映射：raised / field 指向 card，well / subtle / sidebar 指向 inset',
    to: '一套 44 个核心槽位；语言只绑值，方言角色带前缀',
  },
  {
    from: 'subtle / selected',
    issue: '位置与状态混在一个词表，hover 与选中共用一个 token',
    to: '位置：canvas / panel / raised / inset / field；状态：state-hover / state-selected',
  },
  {
    from: ':root 绑定 Admin',
    issue: '一种语言被当成默认值，作用域外按 Admin 渲染',
    to: 'data-language 挂在 html，由防闪烁脚本与主题一起写入；CSS 不设默认',
  },
  {
    from: 'THEMES[].preview[surface]',
    issue: '设计系统常量知道页面区域',
    to: 'preview[language][mode]',
  },
  {
    from: 'ThemeSwitcher 的 surface prop',
    issue: '共享组件被迫知道自己在哪个区域',
    to: 'language prop，或从 data-language 作用域读',
  },
]
