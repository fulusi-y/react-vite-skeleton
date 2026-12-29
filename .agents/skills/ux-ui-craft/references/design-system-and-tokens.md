# Design System / Token / 组件地基手册（先修地基，再谈页面）

> **定位**：这是 `ux-ui-craft` 的**地基级手册**，不是视觉风格附录。`SKILL.md` 的 Stage 0.5 与 **Gate S（Design System Foundation Gate）** 以本文件为准。  
> **核心判断**：在本身不规范的代码/设计系统上直接修页面 UX/UI，AI 越努力越可能制造平行系统、裸色值、组件重复、主题硬编码、override 战争与视觉漂移——**越修越乱、越修越糟**。规范的 Design System / Token / 组件边界，是让 AI 发散得“合理、可控、可回归”的护栏。

## 1. 为什么设计系统与 Token 是地基

- **Token 是设计决策的唯一事实源**：颜色、字体、间距、圆角、阴影、层级、动效、断点都应有语义化来源；组件只消费语义 token，不在页面里猜值、写死值。
- **Design System 是 AI 的行为边界**：没有边界，模型会“为了这个页面好看”再造一套按钮/卡片/主题；边界清楚，模型才知道什么可以改、什么必须复用、什么要扩展 variant、什么需要批准。
- **底座不健康时，页面级修补会放大问题**：脏 token、重复原语、硬编码、`!important` 覆盖、按主题 id 写分支，会让局部修改波及全站，且无法通过截图回归发现。
- **不是“盲目复用现有 token”**：如果底层 token 本身浑浊/冲突/缺失，盲目复用会让每个页面一起显廉价。先审计、再决定**继承 / 修复 / 重建 / 隔离迁移**，然后才允许页面实现与视觉升级。

## 2. 核心原则（优先级高，不按喜好绕过）

1. **Source of truth 唯一**：先找 token 源与生成链（CSS Variables / Tailwind `@theme` / Token JSON / 设计系统包 / 样式守卫）。**生成物只读、不手改**；要改就改源并重新生成。
2. **三层分离**：`Primitive（基础色板/尺度，仅主题/生成器使用）→ Semantic（语义角色，组件唯一消费层）→ Component alias（可选、少量）`。组件不得直接消费 primitive 或裸值。
3. **复用优先，扩展其次，新建最后**：先查共享原语/既有模式 → 扩展 variant/size/intent → 组合 → 确实没有才新建，并登记到组件清单。
4. **页面不建平行系统**：禁止页面级裸 hex/px/阴影、禁止复制一套局部 token、禁止私造 `SegmentedControl/Dialog/Input`、禁止用 `!important` / 高优先级选择器打补丁战争。
5. **Token 必须语义化**：`bg / surface / text / border / accent / status / focus / disabled / overlay` 等按角色命名，不按外观命名（避免 `blue-500-button` 之类）。
6. **主题/密度/圆角/多品牌轴由共享语义变量与 `data-*` 驱动**：不在组件里按主题 id 写硬编码分支；多主题改变大面积画布/表面/墨色关系，不是只换按钮色。
7. **不盲复脏底座**：发现 token 冲突/浑浊/缺语义/重复原语，先按 §7 安全修复；修不了就隔离并记录债务，不能假装“复用了 token”。
8. **可回退的渐进迁移**：保留旧 token/旧组件公共 API/路由/测试选择器/埋点；用 alias/包装/弃用期迁移，不一次性全站重命名。
9. **护栏先于大改**：先有 token lint、样式守卫、基线截图/视觉回归、构建校验，再改 token 源和组件层；改完用真实渲染 + 多主题/多宽度验证。
10. **例外必须记录**：确需偏离默认（复杂数据台局部多层表面、门户编辑衬线、轻量透明模糊）写清：违反哪条 / 业务代价 / 生效范围 / 对比度与渲染验证；**Hard Floor 不得例外**（见 [`modern-craft-floor.md`](modern-craft-floor.md) 例外协议）。

## 3. Stage 0.5 · Foundation Audit（盘点与诊断）

> 与 Stage 0 Discover 五步衔接；旧项目 / Redesign / Optimize Implement 必须先做，Create 新项目可做轻量版本（确认无既有系统 + 建立新地基计划）。可与 Stage 1 UX 并行推进，但 **Gate S 必须在 Stage 2 / 整页构建前 PASS**。

### 3.1 仓库与运行形态
- 约束文档：`AGENTS.md`、设计系统文档、样式守卫/CI 脚本、设计规范链接。
- 技术栈与样式方案：CSS Variables / Tailwind `@theme` / CSS Modules / Sass / CSS-in-JS / Tailwind 默认类 / 内联样式；SPA / SSR / 桌面 WebView / 浏览器扩展 Shadow DOM / 微前端。
- 构建/生成链：token 生成器、构建产物、是否有人手改 `dist`/生成 CSS；`lint / typecheck / build / test / e2e / visual regression` 命令。
- 特殊契约：CSP、Shadow DOM 样式隔离、多主题/明暗/密度/圆角轴、快捷键、自动化测试选择器、已有 a11y 成果。

### 3.2 Token 审计
- 找到所有 token 定义位置与消费方式（CSS vars、Tailwind color/theme config、SCSS vars、JSON、组件库 theme、内联硬编码），标出**源文件 vs 生成物**与**事实源优先级**。
- 盘点类别是否齐全：颜色（背景/表面/文本/边框/强调/状态/焦点/遮罩）、字体（family/size/line-height/weight/tracking/measure）、间距、圆角、边框/分割线、阴影/elevation、z-index、动效（duration/easing）、断点/容器、控件高度/触控尺寸、图标尺寸、透明度。
- 健康检查：
  - 三层是否混用（组件直接用 primitive/裸值）？
  - 是否有重复语义角色不同值、同名不同义、透明度/派生色随手写？
  - 是否有裸 hex/rgb/px/任意值（Tailwind `text-[#...]`/`rounded-[13px]` 等）？统计数量与分布，作为基线。
  - 对比度（正文/placeholder ≥4.5:1，大字/边界/图表线/focus ≥3:1）是否由 token 组合保证？
  - 明暗/多主题/密度/圆角轴是否由语义变量驱动？是否按主题 id 写硬编码分支？
  - 陈旧/废弃/未使用 token、生成物与源不一致、文档与实现不一致？
  - 边框/阴影/圆角是否互相打架（边框+大扩散灰影叠死、圆角阶梯相等、全局 `round` 把紧凑控件拉成药丸）？

### 3.3 组件与样式架构审计
- 共享原语清单与来源：`Button / Input / Select / Textarea / Checkbox / Radio / Switch / Tabs / SegmentedControl / Card / Dialog / Drawer / Menu / Toast / Tooltip / Table / PageHeader` 等；谁维护、从哪里 import、是否唯一。
- 重复/分叉实现：页面是否私造按钮/输入框/弹窗/标签？同一 intent 是否多个视觉版本？旧组件是否仍被新页面复制？
- 组件 API/变体/状态：`variant / size / intent / state` 是否清楚？是否有受控/非受控、slot/composition、disabled/loading/error/read-only/selected/expanded？是否依赖页面级 class 覆盖？
- CSS/样式架构：全局样式、模块化、utility 混用、选择器优先级、`!important` 数量与用途、深层覆盖、dead CSS、inline style、`style` 变量注入是否规范。
- 页面/区块与组件映射：哪些是共享原语、哪些是一次性页面代码、哪些应上收为共享模式。

### 3.4 主题 / 多轴 / 跨端
- 明暗、多主题、密度、圆角、多品牌是否共享语义变量与 `data-*`；是否只换 5% 按钮色而骨架/大面积不变。
- 跨 Surface / Shadow DOM：Token 命名空间是否独立（不把后台 compact 密度和门户品牌主题混用）；扩展 Shadow Root 是否显式注入变量、focus ring、reduced-motion。

### 3.5 诊断结论（证据分级，不空泛打分）
- 每条发现含：**位置/证据 → 现象 → 根因 → 影响面 → 最小有效修正 → 置信度（Verified / High-confidence / Design consideration / Unknown）**。
- 系统状态分类（写入 Foundation Contract）：
  - `Healthy`：源/层/组件/主题基本健康，少量局部漂移；可继承 + 局部修复。
  - `Local drift`：系统可用但有局部硬编码、重复组件、个别脏 token；修局部 + 加护栏。
  - `Dirty token system`：源本身浑浊/冲突/缺语义/多主题换皮；必须修源或隔离，禁止直接页面打补丁。
  - `Parallel systems`：多套 token/组件库/主题并存且互相覆盖；先统一命名空间/别名/弃用策略，不能继续叠加第三套。
  - `No system`：新项目/小页面无系统；建立最小 Token + 原语地基（不照搬大而全套件）。

## 4. Foundation Decision（四选一决策，不默认“全部重写”）

| 决策 | 何时选 | 必须做什么 | 禁止 |
|---|---|---|---|
| **Inherit 继承** | 系统健康、范围不触底层 | 记录事实源/Token 映射/组件清单；新代码只用现有语义 token/原语；局部缺口走延展 | 页面另建 token；为“更好看”重命名全站 token |
| **Repair 修复** | 局部漂移/脏 token/缺语义/重复组件 | 先加护栏与基线；修 token 源（补语义/去冲突/别名旧值）；统一重复原语；逐片迁移 + 截图回归 | 页面级补丁代替修源；盲改全局 token 值不回归；手改生成物 |
| **Rebuild 重建地基** | 小项目/无系统/旧系统彻底不可用且范围允许 | 先立最小三层 token 架构 + 少量原语 + 主题/密度规则；旧页面分批迁移；记录旧值→新值映射 | 一次性全站重写；把重建变成无边界视觉大改 |
| **Isolate & Migrate 隔离迁移** | 大型老项目/高风险，短期不能全修 | 新语义层/新命名空间（如 `ds2-`）只服务新范围；旧 token 通过 alias/适配层逐步迁移；新代码不得直接裸值/旧脏值；写清债务/迁移计划/退出条件 | 新旧混写无边界；为了新页面改坏全站旧组件；不记录债务 |

> **Foundation Decision 写入 Foundation Contract 并由 Gate S 审。** 若用户不允许修复底座且继续在脏系统上打补丁：Gate S 应 `BLOCK` 上报，给出“先修底座 / 隔离迁移 / 缩小范围只做诊断”的选项与代价；不得静默通过后再声称“已规范”。

## 5. Token 架构与命名规则

### 5.1 三层与单一事实源
```text
Primitive（基础色板/尺度：仅主题定义与生成器使用）
  → Semantic（语义角色：bg / surface / text / border / accent / status / focus / overlay / disabled…）
    → Component alias（可选：如 --button-primary-bg；少量、稳定、不复制语义层）
```
- 有源文件就改源并重新生成；生成 CSS/JSON/theme 文件禁止手改；提交检查源与生成物一致。
- 既有项目不强求改名；先建立**映射表**（旧 token/裸值 → 语义角色 → 新/保留 token），再决定 alias 或迁移。

### 5.2 最少要覆盖的 Token 类别

| 类别 | 最小语义集合（示例，按项目命名映射） |
|---|---|
| 颜色·底与面 | `bg/canvas`、`surface`、`surface-raised`、`surface-subtle`、`overlay/scrim` |
| 颜色·文字 | `text-primary`、`text-secondary`、`text-muted`、`text-on-accent`、`text-disabled` |
| 颜色·边界 | `border-subtle`（结构分隔退让）、`border-default`、`border-strong`（控件/focus） |
| 强调与状态 | `accent`、`accent-hover/pressed/soft`、`focus-ring`、`info`、`success`、`warning`、`danger`（语义诚实，中性提示不用警告黄） |
| 字体 | `font-sans/display/mono`、`text-xs…display`（字号+行高配对）、`weight-*`、`tracking-*`、`measure`（行长 45–75ch） |
| 间距/布局 | `space-*` 尺度、`container`、`gutter`、`grid-columns` |
| 圆角/边框/阴影 | `radius-sm/md/lg/xl`（≤3–4 档，内≤外）、`border-width-*`、`shadow-1/2/3`（边框与阴影勿叠死） |
| 控件/触控 | `control-sm/md/lg`、`hit-target`（移动 ≥44px，桌面≥24px 底线）、`icon-sm/md/lg` |
| 动效 | `duration-instant/fast/base/slow/reveal`、`ease-enter/exit/out/in-out/spring/editorial`、`distance-sm/md/lg`、`stagger`、`spring-*`；按表面绑定（Operate 快/准/有方向；Portal 编辑式/分段），共享原语消费契约令牌；不得有死令牌；并遵守 `prefers-reduced-motion` 与手动开关 |
| 层级 | `z-base/sticky/dropdown/modal/toast`（不让 z-index 随手写 9999） |

### 5.3 语义、状态与主题
- **状态 token**：hover / pressed / selected / disabled / read-only / invalid / loading / focus-visible 应有语义规则或可组合规则，而不是每个页面自由调透明度/颜色。
- **主题轴**：浅/深、多主题、密度、圆角、品牌通过共享变量 + `data-*` 驱动；主题切换至少改变 60–85% 大面积画布/表面/墨色/材质关系，不是只换按钮色；全组主题最多 1 个 `默认` 标记。
- **圆角/间距/边框纪律**：圆角阶梯严格递增、同视图 ≤3 档、内≤外；紧凑控件显式 8–10px 圆角防全局 `round` 药丸化；结构分隔用退让边框/浅线，强边框只给控件/焦点；边框与阴影互斥（另见 [`surface-component-playbook.md`](surface-component-playbook.md) §2.9）。
- **对比度**：token 组合结果要实测（正文/placeholder ≥4.5:1；大字/边界/focus/图表线 ≥3:1）；不靠估算或“颜色看起来够深”。

### 5.4 硬规则
- 组件只消费 semantic（或稳定 component alias）；页面/业务代码不写裸 hex/rgb/px 样式值；Tailwind 任意值（`text-[#...]`、`rounded-[13px]`）需例外记录。
- 不复制语义层到页面局部；不建立“页面专用 token 文件”；不按主题 id 写 if/hardcode；不在页面覆盖共享组件内部样式。
- 新 token 命名先查已有语义；同角色不造第二个名字；废弃 token 走 alias/弃用注释/迁移计划，不直接删到页面崩。
- 改 token 值属于全局变更：必须有多宽度/多主题/组件代表页截图回归（见 §8）；影响面不清就缩小变更或走隔离层。
- **动效令牌不是摆设**：duration/easing/distance/stagger 必须按表面绑定并被真实消费者使用（组件/动画/View Transition/页面编排）；定义了无消费者的死令牌要删除或接入；`prefers-reduced-motion` 与手动开关必须有真实消费者（不能只写 CSS 无人设置属性）。动效编排规则见 [`motion-and-choreography.md`](motion-and-choreography.md)。

### 5.5 Token / 原语映射表（模板）
```markdown
| 语义角色 | 目标项目 Token / 类名 / 原语 | 消费位置 | 状态/主题 | 例外/备注 |
|---|---|---|---|---|
| 画布/表面阶梯 | --color-bg / --color-surface / Card | 页面布局、卡片 | 明/暗、多主题 | |
| 文本主/次/弱 | --color-text / -secondary / -muted | 标题、正文、meta | 对比 ≥4.5:1 | |
| 退让边框 | --color-border-subtle | 列表分隔、结构线 | | 不回退到强边框 |
| 强调/焦点 | --color-accent / --color-focus | 主 CTA、选中、focus ring | 主 CTA 唯一 | |
| 状态色 | --color-info/success/warning/danger | 提示/错误/风险 | 中性提示不用 warning | |
| 圆角/阴影/间距 | --radius-* / --shadow-* / --space-* | 组件与容器 | 圆角 ≤3 档 | |
| 原语/组件 | Button / Input / Dialog / Tabs … | 页面与区块 | 8 状态 | 不新建重复件 |
```

## 6. 组件系统治理（Component Contract）

### 6.1 新建/修改组件前的选择顺序
1. **搜索现有**：是否有同 intent 的原语/组件/模式卡（含 [`surface-component-playbook.md`](surface-component-playbook.md) 与 `core-design-points.md`）？
2. **扩展 variant/size/intent**：优先在共享组件增加有边界的变体（并补状态/测试），而不是页面 fork。
3. **组合**：用既有原语组合页面区块，不复制底层交互。
4. **确实缺失才新建**：登记到组件清单/模式库；说明为什么现有不能复用、归属哪层（primitive/composite/page-specific）、状态/API/a11y 负责人。

### 6.2 组件契约（每个共享原语至少有）
- **Anatomy**：root / label / icon / helper / error / counter / slots。
- **Variants / intents / sizes**：命名而非样式描述（primary/secondary/ghost/destructive；sm/md/lg；不堆无限变体）。
- **States（适用时）**：default/hover/focus-visible/active/disabled/loading/error/success/selected/expanded/read-only/indeterminate。
- **API/语义**：按钮或链接、受控/非受控、`aria-*` 状态、键盘交互、焦点管理/归还；不重新发明 dialog/menu/tabs/combobox 行为。
- **Styling**：只用语义 token 或组件 alias；不依赖页面级覆盖；不读页面主题 id。
- **Composition & ownership**：哪些可组合/哪些内部保留；页面只传语义 props/slot，不写覆盖 CSS。

### 6.3 禁止清单
- 私造第二套 `Button / Input / Select / Tabs / SegmentedControl / Dialog / Menu / Toast / Card`；
- 页面里复制共享组件再改样式（fork）；用 `!important`/超长选择器压过共享样式；
- 用 utility 硬编码覆盖 token 结果（`text-[#...]`、`rounded-[20px]`、随手 `shadow-[...]`）而无例外记录；
- 为了一个页面改全局 token 值且不做多页/多主题回归；
- 把原生 App/第三方库规范混进当前 Web 系统而不标注适用范围；
- 新增 UI 库/图标库解决单个组件问题（先评估依赖/包体积/一致性/维护成本）。

## 7. 脏底座修复与安全迁移（防“越修越乱”）

> 顺序不能反：**先护栏与基线 → 再修 token 源 → 再统一原语/组件 → 再逐片迁移 → 再删旧代码**。

1. **冻结与基线**：记录当前 token 清单、`DEAD/重复/硬编码` 基线数量、关键页面多宽度（320/375/390/768/1440）+ 明暗/主题截图；列保护清单（路由/表单字段/analytics/SEO/法务/公共组件 API/测试选择器/a11y 成果）。
2. **先加护栏**：若项目有 lint/stylelint/test，先在配置中加可执行规则（禁止新增裸 hex/任意值/`!important`/重复组件）；没有就至少把检查清单写进 Design Contract 并在交付前人工核对（不为了检查乱装重依赖）。
3. **修 Token 源**：
   - 清理浑浊/冲突/重复语义：合并近似角色、统一命名、补齐缺失 semantic（focus/disabled/border-subtle/overlay 等）；
   - 给旧 token 建 alias 到新 token（旧代码继续可运行），不要一次性重命名全站；
   - 修正生成链，禁止手改生成物；对比度实测；先修最影响 UI 的 token（背景/表面/文本/边框/accent/状态），不要一次重写所有尺度。
4. **统一原语与组件**：
   - 先修共享壳层/原语（Button/Input/Dialog/Tabs/SegmentedControl/PageHeader 等），再改页面；
   - 对重复/旧组件做包装/alias/弃用标记，逐页替换；保留公共 API 与测试选择器；改 API 需迁移说明；
   - 用同源清扫（Pattern Sweep）全局检索同类 `*Grid / *Picker / *Preview / *Header / *Tree` 等，防止只修一个页面漏掉同类。
5. **逐片迁移**：按页面/功能切片提交；每片只把受影响区域迁到新语义 token/原语；改完对比基线截图；不夹带无关视觉重设计（视觉重构另走 L2–L4 + Direction Plan）。
6. **验证与清理**：多宽度 + 明暗/多主题 + 密度/圆角轴 + 键盘/读屏/200% 缩放 + reduced-motion；无 console/404/破图；确认规则/组件/主题全覆盖；删除 dead token/dead CSS/废弃组件，更新文档与映射表。
7. **回滚与记录**：每次迁移可独立回滚；记录旧→新映射、仍存债务、未验证项和下一步；例外写进 Exception Log。

## 8. 护栏、验证与交付

### 8.1 自动化检查（有工具则用，没有不强行安装）
- Token/样式 lint：禁止新增裸色值/裸圆角/裸阴影/任意 Tailwind 值/`!important`/inline style；检查 Tailwind 默认色残留；检查主题硬编码分支。
- 组件检查：重复组件/孤儿样式/未使用 token/dead CSS；组件清单与使用范围；构建产物不含未生成源。
- 质量门槛：`lint / typecheck / build / test / e2e`（项目已有命令）；可选视觉回归截图（320/375/390/768/1440 × 明暗/主题）。
- 对比度/无障碍自动化（axe 等）只作辅助，不替代键盘/读屏/真实渲染。
- 性能预算：不因修样式引入大面积 blur/重脚本/布局跳动；遵守 [`ux-architecture-playbook.md`](ux-architecture-playbook.md) §6.8。

### 8.2 手动验证
- 抽查 2–3 个代表页面 + 核心原语（按钮/输入/弹窗/表格/标签）在明暗/多主题/密度或圆角轴下是否一致；无页面级私造组件/裸值新增。
- 检查 DOM/样式：消费的是语义 token；没有按主题 id 写分支；没有边框+大灰影叠死、圆角阶梯打架、警告黄画中性提示。
- 同源清扫结果：全局检索结果与清理记录；`*Grid / *Picker / *Preview / *Header / *Tree` 等。
- 多宽度/键盘/读屏/200% 缩放/320px reflow/reduced-motion 仍按 Gate B2 执行（Implement 真实渲染；Prompt-only 走 B2-P 规格审查）。
- **未验证项必须明确标注**；代码扫描/构建通过不能替代真实渲染；截图通过不能替代交互/键盘/读屏。

### 8.3 交付物
- **Foundation Audit**（盘点/证据/状态分类/置信度）
- **Foundation Contract**（见 §9，决策 + 映射 + 迁移/护栏计划）
- **Token / 原语映射表**
- **Migration / Deprecation Plan**（若 Repair/Rebuild/Isolate）
- **Exception Log**（若偏离默认）
- **验证结果**（命令结果 + 多宽度/主题截图/未验证项）

## 9. Foundation Contract 模板（可复制）

```markdown
# Design System / Token Foundation Contract：{{产品 / 范围}}

## 1. 盘点结论
- 运行形态/技术栈/样式方案：
- Token 事实源（源文件 / 生成物 / 生成命令）：
- 共享原语与组件清单：
- 主题/密度/圆角/多品牌轴：
- 已有校验命令/护栏：
- 诊断状态：Healthy / Local drift / Dirty token system / Parallel systems / No system
- 关键证据（位置 + 现象 + 影响 + 置信度）：

## 2. Foundation Decision
- 选择：Inherit / Repair / Rebuild / Isolate & Migrate
- 理由与范围（改什么 / 不改什么 / 不碰的公共 API 与保护项）：
- 迁移策略（alias/包装/弃用期/分批切片/回滚）：
- 风险、债务、需用户批准项（如 DELETE/RENAME/全局 token 值变更）：

## 3. Token / 原语映射
| 语义角色 | 目标 Token / 类名 / 原语 | 消费位置 | 状态/主题 | 例外/备注 |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## 4. 护栏与验证
- 新增/已有检查：lint / typecheck / build / test / token lint / 截图回归：
- 多宽度/多主题/键盘/读屏/200% 缩放/reduced-motion 验证计划：
- 例外记录（规则 / 代价 / 范围 / 验证）：

## 5. 切片计划与退出条件
1. 护栏/基线：
2. Token 源修复或新地基建立：
3. 原语/组件统一：
4. 代表页面迁移（切片）：
5. 同源清扫/删除旧资产/文档更新：
- 完成标准与未解决项：
```

## 10. Gate S · Design System Foundation Gate（独立 Reviewer 检查）

> 出口条件：Stage 0.5 / Foundation Contract 后、Stage 2 视觉方向与整页构建前（可与 Stage 1 UX 并行，但不得跳过）。任一 hard failure → `REWORK` 回 Stage 0.5；3 轮仍不过或需用户决策 → `BLOCK`。Reviewer 须逐项给证据并主动尝试 1 个失败场景（新增裸值/主题切换/组件 fork/全局 token 改动）。

- [ ] **事实源清楚**：Token 源文件/生成物/生成命令/负责人可定位；生成物未被手改；组件原语清单与 import 路径唯一。
- [ ] **诊断可信**：关键问题有位置/证据/影响/置信度；系统状态分类（Healthy / Local drift / Dirty / Parallel / No system）合理；不是空泛“感觉廉价”。
- [ ] **Foundation Decision 合理**：Inherit/Repair/Rebuild/Isolate 与风险/范围匹配；没有在脏 token/平行系统上直接打页面补丁；需修复处有安全迁移/回滚/保护清单；修不了有 BLOCK/隔离方案与债务记录。
- [ ] **Token 架构**：三层清楚、语义角色覆盖核心类别、状态/主题/密度/圆角轴由语义变量/`data-*` 驱动、对比度可保证、无重复/冲突/裸值新增、无手改生成物。
- [ ] **组件边界**：共享原语清单/变体/状态/API/a11y 明确；无重复/私造组件；页面不建平行样式/不靠 override 战争；新组件有登记与归属。
- [ ] **护栏与验证**：已有/计划中的 token lint/样式守卫/构建测试/截图回归明确；多宽度/多主题/键盘/读屏/200% 缩放/reduced-motion/未验证项写清；同源清扫范围明确。
- [ ] **Prompt-only 适配**：Prompt-only 同样通过 Gate S（审 Foundation Contract/映射/护栏是否写进提示词，标注未渲染；执行后按真实渲染 B2 验收）。
- [ ] **Audit 只读**：Audit 用本清单做诊断镜头，不改文件、不冒充修复通过；修复转 Optimize/Redesign 再走完整 Gate S。

## 11. 常见反模式（看到就 halt）

- **在脏底座上直接修页面**：token 浑浊/冲突/缺语义/重复组件没处理，就直接调页面颜色/圆角/阴影 → 越修越乱；Gate S 不通过先别做视觉大建。
- **盲目“复用现有 token”**：脏 token 会让每个新页面一起廉价；先审计/修源或隔离。
- **页面级平行系统**：新页面自建 `--page-*` token/局部按钮/局部弹窗/覆盖 CSS，短期快、长期债。
- **手改生成物/到处裸值**：`text-[#...]`、`rounded-[13px]`、`shadow-[...]`、inline style、`!important` 升级。
- **全局大改无回归**：改一个 token 值不做多页/多主题/多宽度截图回归；一次性重命名全站 token 导致大面积破坏。
- **只修单个组件不做同源清扫**：同类 `*Grid / *Picker / *Preview / *Header / *Tree` 漏改，系统继续漂移。
- **把样式当设计系统**：只有 Tailwind 工具类/默认色/组件库默认样式，没有语义层与组件契约；或反过来，有大全套件却与项目品牌完全冲突。
- **宣称“设计系统已规范”但没证据**：没有 source of truth、没有映射表、没有组件清单、没有真实渲染/多主题验证。

## 12. 与其他文件的关系

- 流程位置与 Gate 矩阵：[`../SKILL.md`](../SKILL.md) Stage 0.5；[`ux-architecture-playbook.md`](ux-architecture-playbook.md) §9.2 Gate S / §9.1.1 模式 × Gate 矩阵。
- 视觉工艺与 Hard Floor：[`modern-craft-floor.md`](modern-craft-floor.md) 例外协议、Token 与一致性、Direction Plan（视觉方向必须遵守 Foundation Contract，如需新 token 走 Foundation Contract 变更）。
- Operate/Workbench 控件与 Token 健康细节：[`surface-component-playbook.md`](surface-component-playbook.md) §1（组件范围/8 状态）、§2.1、§2.8–2.9。
- 审计/重构/契约/验证模板：[`optimization-playbook.md`](optimization-playbook.md) §3.3、§4.2、§7.4–7.5、§8。
- 总览与文件地图：[`overview.md`](overview.md)。
