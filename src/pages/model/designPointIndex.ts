/*
 * 设计点检索索引：来自 skill `ux-ui-craft` 的 31 条母题、187 张形态卡与 14 类内容类型路由表。
 * 页面只负责检索与呈现；这里只收路由表实际引用到的卡片，避免把整座卡库搬进页面。
 */

export type TaskSurfaceId = 'persuade' | 'experience' | 'operate' | 'read' | 'utility'

export interface TaskSurfaceSpec {
  id: TaskSurfaceId
  /** 规范英文名（与 skill 一致） */
  name: string
  /** 短标签：分段控件用 */
  label: string
  density: string
  freedom: string
  motion: string
  flat: string
  good: string
  bad: string
  /** 内容类型没有给出该 Surface 的专门形态时的兜底描述 */
  fallbackShape: string
}

export const TASK_SURFACES: readonly TaskSurfaceSpec[] = [
  {
    id: 'persuade',
    name: 'Persuade',
    label: '说服',
    density: '舒展',
    freedom: '高：可做装置、可对照、可核对、可操作',
    motion: '可有一个编排时刻',
    flat: '不允许未声明平铺',
    good: '装置感：结构锚点 + 联动 + 可验证信息；可定位、可对照、可核对、可操作',
    bad: '两列 dl、纯段落 + 列表、假终端 / 假截图',
    fallbackShape: '按内容类型选结构锚点 + 选中联动 + 可验证信息（见机制配料）',
  },
  {
    id: 'experience',
    name: 'Experience',
    label: '体验',
    density: '舒展',
    freedom: '高：可做装置、可对照、可核对、可操作',
    motion: '可有一个编排时刻',
    flat: '不允许未声明平铺',
    good: '装置感：结构锚点 + 联动 + 可验证信息；可定位、可对照、可核对、可操作',
    bad: '两列 dl、纯段落 + 列表、假终端 / 假截图',
    fallbackShape: '按内容类型选结构锚点 + 选中联动 + 可验证信息（见机制配料）',
  },
  {
    id: 'operate',
    name: 'Operate',
    label: '操作',
    density: '紧凑',
    freedom: '中：可扫描、可定位、可批量 / 行内操作',
    motion: '只做反馈与连续性',
    flat: '仅限设置项说明等局部',
    good: '可扫描、可定位、可批量 / 行内操作；编号、状态、筛选、紧凑密度',
    bad: '营销式表演、无状态的静态说明、拖拽炫技',
    fallbackShape: '可扫描、可定位：编号 + 状态 + 筛选 + 行内操作',
  },
  {
    id: 'read',
    name: 'Read',
    label: '阅读',
    density: '可读优先',
    freedom: '低：目录、锚点、编号、层级',
    motion: '只做反馈与进度',
    flat: '合法默认（需标 plain-by-intent）',
    good: '平铺 / 目录 / 锚点是合理默认；做好层级、编号、可检索与阅读节奏',
    bad: '为了「高级」强加交互 / 动画 / 拖拽',
    fallbackShape: '保留平铺 + 目录 / 锚点 + 编号（plain-by-intent）',
  },
  {
    id: 'utility',
    name: 'Utility',
    label: '工具',
    density: '极简',
    freedom: '最低：即时完成',
    motion: '即时',
    flat: '合法默认',
    good: '即时、极简、少层级',
    bad: '引入装置、多步交互',
    fallbackShape: '单列、少层级、即时完成',
  },
]

export interface CardSpec {
  slug: string
  title: string
  role: string
  /** 可借的槽位：结构、交互或证据层 */
  borrow: string
  featured?: boolean
}

export const CARDS: Record<string, CardSpec> = {
  'teepin-portapu-stack-promises': {
    slug: 'teepin-portapu-stack-promises',
    title: '四层分层架构等轴测叠栈 × 点阵规范参数卡',
    role: '陈列与卡片',
    borrow: '叠层结构 + 参数面板',
  },
  'heron-banchi-pattern-audit': {
    slug: 'heron-banchi-pattern-audit',
    title: '红笔批注与一键采纳检视台',
    role: '交互与流程',
    borrow: '逐项核对 + 采纳反馈',
    featured: true,
  },
  'longeva-clinical-step-compare': {
    slug: 'longeva-clinical-step-compare',
    title: '粘性堆叠步骤卡 + 对照矩阵',
    role: '信息与转化',
    borrow: '分阶段叠放 + 三列对照',
  },
  'crevo-qiongtong-cobalt-wireframe-ledger': {
    slug: 'crevo-qiongtong-cobalt-wireframe-ledger',
    title: '巨字水印双色调宣言 + 编号发丝列表',
    role: '陈列与卡片',
    borrow: '编号发丝列表 + 强调色线框',
  },
  'goodgarms-borderless-value-matrix': {
    slug: 'goodgarms-borderless-value-matrix',
    title: '无边框三栏价值矩阵',
    role: '信息与转化',
    borrow: '无边框分栏 + 悬停聚焦',
    featured: true,
  },
  'heron-gongdu-budget-ledger': {
    slug: 'heron-gongdu-budget-ledger',
    title: '滑块式动态计价明细表 × 档次切换矩阵',
    role: '信息与转化',
    borrow: '单线明细表 + 等宽数字对齐',
  },
  'northeasttomato-cannery-faq-modal': {
    slug: 'northeasttomato-cannery-faq-modal',
    title: '手风琴展开问答 + 直联表单区',
    role: '陈列与卡片',
    borrow: '0 → 1 折叠 + 展开保留状态',
  },
  'northeasttomato-sku-catalog-grid': {
    slug: 'northeasttomato-sku-catalog-grid',
    title: '规整编号卡片网格 + 规格参数实时检视条',
    role: '导航与筛选',
    borrow: '统一图示卡 + 实时规格检视',
  },
  'goodgarms-typographic-cloud': {
    slug: 'goodgarms-typographic-cloud',
    title: '无框大字分类词云 + 4 槽位悬停卡',
    role: '导航与筛选',
    borrow: '大字筛选 + 4 槽位上限',
  },
  'freshfold-pricing-ledger': {
    slug: 'freshfold-pricing-ledger',
    title: '票据撕口线双卡 + 编号价目表',
    role: '信息与转化',
    borrow: '票据式明细 + 编号价目',
  },
  'crevo-jizhen-chat-bubbles-quotes': {
    slug: 'crevo-jizhen-chat-bubbles-quotes',
    title: '强调色横杠巨标题 + 多段聊天气泡',
    role: '信息与转化',
    borrow: '时间分组 + 对话气泡',
  },
  'longeva-biomarker-sample-card': {
    slug: 'longeva-biomarker-sample-card',
    title: '四条并行水平进度条数据卡',
    role: '陈列与卡片',
    borrow: '指标条 + 变化口径',
  },
  'brightpath-shiyue-staggered-steps-guarantees': {
    slug: 'brightpath-shiyue-staggered-steps-guarantees',
    title: '交错步进胶囊 + 四栏亮点底带',
    role: '交互与流程',
    borrow: '交错步骤 + 当前态',
  },
  'filip-yinjian-proof-sheet-matrix': {
    slug: 'filip-yinjian-proof-sheet-matrix',
    title: '编号缩略图矩阵 × 悬停聚焦',
    role: '陈列与卡片',
    borrow: '统一裁切 + 悬停聚焦',
  },
  'filip-qixu-sheet-strip-morph': {
    slug: 'filip-qixu-sheet-strip-morph',
    title: '二维矩阵 → 横向无限图组长卷形变',
    role: '陈列与卡片',
    borrow: '陈列语法 + 查看器',
  },
  'oven-zhuoyi-split-timeline': {
    slug: 'oven-zhuoyi-split-timeline',
    title: '夹峙大年份数字 + 交互名录',
    role: '信息与转化',
    borrow: '时间轴 + 当前节点',
  },
  'goodgarms-centered-opposing-hero': {
    slug: 'goodgarms-centered-opposing-hero',
    title: '居中超大字排印 + 全宽对向瀑布流首屏',
    role: '首屏舞台',
    borrow: '单一主焦点 + 尺度张力',
    featured: true,
  },
  'notion-hero-live-workspace': {
    slug: 'notion-hero-live-workspace',
    title: '紧排大字首屏直插可操作应用视窗',
    role: '首屏舞台',
    borrow: '真实界面状态做首屏',
  },
  'daylight-interrupted-manifesto': {
    slug: 'daylight-interrupted-manifesto',
    title: '暖白大字陈述段 + 句内可点击提示徽章',
    role: '叙事与页脚',
    borrow: '宣言 + 低对比转高对比',
    featured: true,
  },
  'crevo-jizhen-together-orb-footer': {
    slug: 'crevo-jizhen-together-orb-footer',
    title: '强调色圆斜箭替字 + 三栏发丝页脚',
    role: '叙事与页脚',
    borrow: '单一行动 + 签名收束',
  },
  'provence-serif-editorial-hero': {
    slug: 'provence-serif-editorial-hero',
    title: '暖白纸感衬线宣言 + 全宽自然光摄影舞台',
    role: '首屏舞台',
    borrow: '编辑式大字 + 慢节奏揭示',
  },
  'trevornoah-curled-paper-card': {
    slug: 'trevornoah-curled-paper-card',
    title: '几何裁切动态纸张折角卡',
    role: '陈列与卡片',
    borrow: '材质拟物 + 点击展开',
    featured: true,
  },
  'notion-context-connector-bridge': {
    slug: 'notion-context-connector-bridge',
    title: '无边框三栏价值阐述 + 多源上下文汇流桥',
    role: '信息与转化',
    borrow: '三栏价值 + 单焦色枢纽',
  },
  'markfolio-yanzhi-process-deck': {
    slug: 'markfolio-yanzhi-process-deck',
    title: '粘滞左栏阶段选择 + 可点击三步叠卡联动',
    role: '交互与流程',
    borrow: '阶段导控 + 叠卡联动',
  },
  'lxl-nightbreeze-split-hero': {
    slug: 'lxl-nightbreeze-split-hero',
    title: '分屏出血人物肖像 + 跨缝双色巨型字标首屏',
    role: '首屏舞台',
    borrow: '分屏出血 + 巨型字标',
  },
  'ui8-featured-mosaic-hero': {
    slug: 'ui8-featured-mosaic-hero',
    title: '暗夜非对称分栏首屏 + 错落摄影拼贴舞台',
    role: '首屏舞台',
    borrow: '错落拼贴 + 纯图先导',
  },
}

export interface MotifSpec {
  id: number
  name: string
}

export const MOTIFS: Record<number, MotifSpec> = {
  1: { id: 1, name: '单一主焦点与视觉锚点' },
  2: { id: 2, name: '主题 / 材质驱动的艺术方向' },
  3: { id: 3, name: '比例与尺度张力' },
  4: { id: 4, name: '非对称与张力构图' },
  5: { id: 5, name: '签名时刻与可记忆装置' },
  6: { id: 6, name: '呼吸感五杠杆' },
  7: { id: 7, name: '边距 · 填充 · 间距节奏' },
  8: { id: 8, name: '区域衔接与段落转场' },
  9: { id: 9, name: '分组与容器克制' },
  10: { id: 10, name: '布局家族多样性与栅格节奏' },
  11: { id: 11, name: '字体人格与清晰字阶' },
  12: { id: 12, name: '色彩角色、单一强调与多主题' },
  13: { id: 13, name: '表面层级与材质深度' },
  14: { id: 14, name: '图像 / 媒体艺术指导与真实素材' },
  15: { id: 15, name: '细节工艺与光学对齐' },
  16: { id: 16, name: '有目的的动效预算' },
  17: { id: 17, name: '微交互与鼠标 / 焦点反馈' },
  18: { id: 18, name: '跟手直接操纵与物理反馈' },
  19: { id: 19, name: '完整交互状态与渐进披露' },
  20: { id: 20, name: '滚动叙事与章节节拍' },
  21: { id: 21, name: '任务动线与单一主 CTA' },
  22: { id: 22, name: '导航、目录与多轴筛选发现' },
  23: { id: 23, name: '陈列、画廊与策展节奏' },
  24: { id: 24, name: '价值证明、对比与定价转化' },
  25: { id: 25, name: '叙事、证言与收束页脚' },
  26: { id: 26, name: '文案即设计' },
  27: { id: 27, name: '响应式重排与移动 Floor' },
  28: { id: 28, name: '可访问性与包容' },
  29: { id: 29, name: '设计系统 · Token 健康 · 多主题' },
  30: { id: 30, name: '品质门禁与真实渲染验证' },
  31: { id: 31, name: '规范、规则与参数清单的可核对装置' },
}

export interface ContentKindSpec {
  id: string
  name: string
  /** 常见平庸默认 */
  defaults: string
  tasks: string
  /** 按 Surface 的合理形态；缺省时落到该 Surface 的 fallbackShape */
  shapes: Partial<Record<TaskSurfaceId, string>>
  mechanism: readonly string[]
  cards: readonly string[]
  motifs: readonly number[]
  /** 建议消费的角色（对应决策链第 5–8 层） */
  roles: readonly string[]
  /** 该内容类型允许以平铺为合理默认（需显式声明） */
  plainByIntent?: boolean
}

export const CONTENT_KINDS: readonly ContentKindSpec[] = [
  {
    id: 'spec',
    name: '规范 / 规则 / 参数 / 清单',
    defaults: '两列 dl、三线表格',
    tasks: '定位 + 对照 + 核对',
    shapes: {
      persuade: '叠层 / 步骤 + 联动面板 + 守护来源',
      operate: '编号可筛选表 + 状态',
      read: '编号定义列表 + 锚点',
      utility: '单列清单 + 即时核对',
    },
    mechanism: ['结构锚点（叠层 / 步骤 / 层级树）', '选中联动', '取值或状态', '至少一个动作'],
    cards: [
      'teepin-portapu-stack-promises',
      'heron-banchi-pattern-audit',
      'longeva-clinical-step-compare',
      'crevo-qiongtong-cobalt-wireframe-ledger',
    ],
    motifs: [31, 12, 15],
    roles: ['panel', 'inset', 'line', 'ink', 'ink-muted', 'accent-text', 'state-selected'],
  },
  {
    id: 'table',
    name: '数据表 / 台账 / 明细 / 报表',
    defaults: '普通 table 全量平铺',
    tasks: '扫描 + 对比 + 定位',
    shapes: {
      operate: '列对齐、tabular 数字、排序 / 筛选、行内操作、空 / 加载 / 错误态',
      persuade: '只留摘要指标 + 对照',
      read: '可折叠明细',
    },
    mechanism: ['列角色（主列 / 数值 / 状态 / 操作）', '汇总行或分布条', '筛选', '行状态'],
    cards: ['goodgarms-borderless-value-matrix', 'heron-gongdu-budget-ledger'],
    motifs: [15, 19, 22],
    roles: ['panel', 'inset', 'line', 'ink', 'ink-muted', 'state-hover', 'success', 'warning'],
  },
  {
    id: 'form',
    name: '表单 / 设置 / 偏好 / 配置',
    defaults: '无分组字段堆叠、保存无反馈',
    tasks: '操作 + 确认 + 恢复',
    shapes: {
      operate: '分组标题 + 说明 + 控件 + 即时预览或保存状态；危险操作单独分区',
      utility: '单列、紧凑、少层级',
      read: '分组 + 说明 + 控件（查阅优先）',
    },
    mechanism: ['分组', 'label 在上方', '错误原因与修复', '保存 / 撤销', '预览'],
    cards: [],
    motifs: [17, 19],
    roles: ['field', 'line-strong', 'focus', 'danger', 'ink', 'ink-muted'],
  },
  {
    id: 'state',
    name: '状态：空 / 错误 / 加载 / 成功 / 无权限 / 离线',
    defaults: '空白、转圈、只有「出错了」',
    tasks: '理解 + 恢复',
    shapes: {
      persuade: '原因 + 下一步 + 主行动；骨架匹配布局；错误给修复；无权限给申请路径',
      operate: '原因 + 下一步 + 主行动；保留上下文与重试',
      read: '原因 + 下一步（平铺说明即可）',
      utility: '一行原因 + 一个行动',
    },
    mechanism: ['状态图标与文案', '行动', '保留上下文', '重试'],
    cards: [],
    motifs: [19],
    roles: ['inset', 'ink', 'ink-muted', 'accent', 'danger', 'success'],
  },
  {
    id: 'doc',
    name: '文档 / 帮助 / FAQ / 更新日志',
    defaults: '大段文字 + 折叠 FAQ',
    tasks: '查阅 + 扫读',
    shapes: {
      read: '目录 / 锚点 + 短段落 + 编号；FAQ 手风琴保留展开状态；更新日志用版本时间线',
      persuade: '目录 + 渐进披露 + 可复制命令',
    },
    mechanism: ['目录', '锚点', '渐进披露', '可复制命令'],
    cards: ['northeasttomato-cannery-faq-modal'],
    motifs: [7, 11, 20],
    roles: ['ink', 'ink-muted', 'line', 'accent-text'],
    plainByIntent: true,
  },
  {
    id: 'search',
    name: '搜索 / 筛选 / 结果 / 目录',
    defaults: '一排下拉 + 列表无反馈',
    tasks: '缩小范围 + 定位',
    shapes: {
      operate: '筛选 chips / 分段 + 结果数 + 清除 + 空态 + 状态同步；结果按密度选行或卡',
      persuade: '筛选状态 + 结果计数 + 一键清除',
    },
    mechanism: ['筛选状态', '结果计数', '空 / 错 / 加载', '一键清除'],
    cards: ['northeasttomato-sku-catalog-grid', 'goodgarms-typographic-cloud'],
    motifs: [22],
    roles: ['field', 'panel', 'inset', 'ink-muted', 'state-selected', 'focus'],
  },
  {
    id: 'account',
    name: '账户 / 权限 / 计费 / 安全',
    defaults: '零散字段、隐藏费用或取消入口',
    tasks: '理解 + 控制 + 信任',
    shapes: {
      operate: '分组分区 + 当前状态 + 变更后果 + 可逆；计费明细透明',
      persuade: '当前状态摘要 + 明细账本 + 可逆说明',
    },
    mechanism: ['状态摘要', '明细账本', '确认 / 撤销', '权限说明'],
    cards: ['freshfold-pricing-ledger'],
    motifs: [21, 24, 26],
    roles: ['panel', 'inset', 'line', 'danger', 'ink'],
  },
  {
    id: 'activity',
    name: '活动 / 通知 / 消息 / 评论 / 协作',
    defaults: '无时间线的纯列表',
    tasks: '追踪 + 归属 + 行动',
    shapes: {
      operate: '时间分组 + 对象 + 操作者 + 可撤销；未读 / 已读区分；可批量处理',
      persuade: '时间分组 + 对象引用 + 可撤销',
    },
    mechanism: ['时间分组', '对象引用', '动作', '撤销 / 已读'],
    cards: ['crevo-jizhen-chat-bubbles-quotes'],
    motifs: [17, 19],
    roles: ['panel', 'inset', 'line', 'ink-muted', 'accent-text', 'state-hover'],
  },
  {
    id: 'analytics',
    name: '分析 / 仪表盘 / 图表 / 指标',
    defaults: '大数字卡阵 + 装饰图表',
    tasks: '比较 + 趋势 + 定位',
    shapes: {
      operate: '指标（值 + 变化 + 口径）+ 图表（轴 / 单位 / 图例）+ 时间范围 + 数据表替代',
      persuade: '摘要指标 + 对照基准 + 数据表替代',
    },
    mechanism: ['指标层级', '图表几何', '对比基准', '无障碍表格'],
    cards: ['longeva-biomarker-sample-card'],
    motifs: [12, 15, 24],
    roles: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'panel', 'ink', 'ink-muted', 'line'],
  },
  {
    id: 'steps',
    name: '引导 / 步骤 / 进度 / 向导',
    defaults: '静态 01 / 02 / 03 卡片',
    tasks: '跟随 + 知道进度',
    shapes: {
      persuade: '步骤条 + 当前 / 已完成 / 未开始 + 可返回 + 保存草稿；单步只做一件事',
      operate: '步骤条 + 当前态 + 上一步 / 下一步 + 校验',
      utility: '单步 + 进度 + 下一步',
    },
    mechanism: ['步骤状态', '进度', '上一步 / 下一步', '校验'],
    cards: ['brightpath-shiyue-staggered-steps-guarantees'],
    motifs: [18, 20, 21],
    roles: ['accent', 'ink', 'ink-muted', 'line', 'success'],
  },
  {
    id: 'pricing',
    name: '定价 / 套餐 / 对比 / 价值证明',
    defaults: '三张等大卖点卡、假评价',
    tasks: '比较 + 决策',
    shapes: {
      persuade: '对照矩阵或账本 + 推荐档 + 透明明细 + 真实证据；可做对比台',
      operate: '对照表 + 推荐档 + 明细',
    },
    mechanism: ['对照维度', '推荐态', '明细', '证据'],
    cards: ['freshfold-pricing-ledger', 'goodgarms-borderless-value-matrix'],
    motifs: [24],
    roles: ['panel', 'inset', 'line', 'accent', 'ink', 'ink-muted'],
  },
  {
    id: 'gallery',
    name: '媒体 / 画廊 / 素材 / 案例陈列',
    defaults: '等大圆角卡片网格',
    tasks: '浏览 + 聚焦 + 选择',
    shapes: {
      persuade: '主推 + 次要、统一裁切比例、悬停聚焦、查看器',
      operate: '缩略尺或列表',
      read: '缩略图 + 标题 + 锚点',
    },
    mechanism: ['陈列语法', '选中态', '查看器', '空 / 缺图'],
    cards: ['filip-yinjian-proof-sheet-matrix', 'filip-qixu-sheet-strip-morph'],
    motifs: [14, 23],
    roles: ['panel', 'inset', 'line', 'state-selected'],
  },
  {
    id: 'timeline',
    name: '时间线 / 版本 / 里程碑',
    defaults: '竖线 + 圆点列表',
    tasks: '顺序 + 时间 + 当前',
    shapes: {
      persuade: '时间轴 / 分组 + 当前节点 + 按类型筛选',
      read: '版本锚点 + 编号 + 可折叠旧项',
      operate: '时间轴 + 状态 + 筛选',
    },
    mechanism: ['时间轴', '状态', '折叠旧项'],
    cards: ['oven-zhuoyi-split-timeline'],
    motifs: [20],
    roles: ['line', 'ink', 'ink-muted', 'accent', 'state-selected'],
  },
  {
    id: 'hero',
    name: '首屏 / 宣言 / 收尾 / 页脚',
    defaults: '居中大标题 + 双按钮 + 链接列',
    tasks: '第一印象 + 收束',
    shapes: {
      persuade: '单一主焦点 + 签名装置 + 收束单一行动；可借 hero / narrative 维度',
      experience: '单一主焦点 + 可操作装置 + 收束单一行动',
    },
    mechanism: ['焦点', '签名', '收束 CTA'],
    cards: [
      'goodgarms-centered-opposing-hero',
      'provence-serif-editorial-hero',
      'notion-hero-live-workspace',
      'daylight-interrupted-manifesto',
      'crevo-jizhen-together-orb-footer',
    ],
    motifs: [1, 5, 25],
    roles: ['canvas', 'panel', 'ink', 'ink-muted', 'accent', 'accent-text', 'display-font'],
  },
]

/** 卡库的六维分布（与 skill 的 187 张卡一致） */
export const CARD_DIMENSIONS: readonly { name: string; count: number }[] = [
  { name: '首屏舞台', count: 47 },
  { name: '导航与筛选', count: 39 },
  { name: '陈列与卡片', count: 40 },
  { name: '信息与转化', count: 23 },
  { name: '交互与流程', count: 12 },
  { name: '叙事与页脚', count: 26 },
]

export const TOTAL_CARDS = CARD_DIMENSIONS.reduce((total, item) => total + item.count, 0)
export const TOTAL_MOTIFS = Object.keys(MOTIFS).length
