# 设计点参考库 · 187 张领域变体与 Blueprints

> 这是 [`../core-design-points.md`](../core-design-points.md)（31 个跨领域核心设计点母题）的**扩展变体库 / 构图实例 / 提示词底料**，不是必须套用的模板清单，也不是页面本身。**使用时机：先完成 [`../ux-architecture-playbook.md`](../ux-architecture-playbook.md) 的 UX/IA/任务流与 UX Contract，并按 `modern-craft-floor.md` 定下视觉方向后，**再用 31 个母题思考并选 4–8 个相关点，按需来这里找 1–3 张变体，不要从 187 张卡反推页面或替页面决定 IA/流程；设计点仅辅助，冲突时 UX Contract 优先。
>
> **纯 UX/UI 提示词库**：每张卡只描述可迁移的 UX/UI 结构、构图比例、层级、交互手感、动效与避坑红线；**不含来源品牌/站点/产品名、行业名词、示例文案、虚构业务数据或品牌化颜色名**。卡片中的标题词、主视觉、人物/产品图、数据指标、证言、列表、表单、页脚等全部是**内容角色占位**，使用时必须映射为目标项目真实内容与语义 token。`slug` 前缀只是来源追溯 ID，不属于提示词内容，使用时可忽略。跨领域复用按机制/内容形态/状态量/Surface 动效预算判断，不按行业限制，也不照搬任何来源案例。
> - **旧项目**：先完成 [`../optimization-playbook.md`](../optimization-playbook.md) 的审查与根因诊断，再决定是否需要从本库参考/替换某个区域的模式；L1 级微调（字距、留白、颜色、状态）不需要也不应该翻本库。
> - **新项目**：先明确页面目标、用户任务、信息架构与内容量，再按需参考；每次只选 3–5 张卡，不要从模式清单反推页面。
> - 只实现用户点名的 `slug` 时，可直接跳到对应维度文件；组合页面时先读本文件完成选型与冲突检查。

## 1. 六个规范维度

| 维度 | 卡数 | 卡库文件 | 解决的页面任务 | 不适合 |
|---|---:|---|---|---|
| 首屏舞台<br>Hero Stage | 47 | [`01-hero-stage.md`](01-hero-stage.md) | 第一印象、定位、主行动、核心视觉隐喻 | 把长文案、复杂表单、大量数据塞进首屏 |
| 导航与筛选<br>Nav & Discovery | 39 | [`02-nav-discovery.md`](02-nav-discovery.md) | 分类、搜索、筛选、目录、场景/模式切换 | 内容量不足时硬造筛选壳子 |
| 陈列与卡片<br>Showcase & Cards | 40 | [`03-showcase-cards.md`](03-showcase-cards.md) | 作品、案例、商品、服务、亮点的创意陈列 | 高密度同质数据表、需要严格逐行对比的后台 |
| 信息与转化<br>Value & Conversion | 23 | [`04-value-conversion.md`](04-value-conversion.md) | 价值主张、对比、定价、证言、询盘与转化 | 缺少真实证据却硬套夸张数字与对比 |
| 交互与流程<br>Interactive & Flow | 12 | [`05-interactive-flow.md`](05-interactive-flow.md) | 流程步骤、配置器、校核台、查看器、长页分镜 | 为交互而交互、没有真实多状态数据 |
| 叙事与页脚<br>Narrative & Footer | 26 | [`06-narrative-footer.md`](06-narrative-footer.md) | 品牌宣言、口碑、收尾 CTA、页脚收束 | 在收尾处继续堆叠多个互相竞争的行动 |

**规范角色映射**：`hero → 首屏舞台`；`discovery / navigation / entry / nav → 导航与筛选`；`showcase / gallery / bento / detail → 陈列与卡片`；`matrix / pricing / cta / social / roster → 信息与转化`；`interactive / process / journey → 交互与流程`；`narrative / testimonials / footer → 叙事与页脚`。全部 187 张卡按此归一，与原目录的细粒度 `regionRole` 兼容。

**规范 / 规则 / 参数 / 清单类区域**（`spec` / `rules` / `policy` / `checklist` / `changelog`）没有独立维度，按机制借用：分层结构 → 陈列与卡片的 `teepin-*` 叠栈 + 参数卡；逐项核对 / 采纳 → 交互与流程的 `heron-banchi-pattern-audit`；同维度对照 → 信息与转化的 `longeva-clinical-step-compare` / `heron-gongdu-budget-ledger`；无边框分栏原则 → `goodgarms-borderless-value-matrix`；编号发丝列表 → `crevo-qiongtong-cobalt-wireframe-ledger`。**先按 [`../content-type-routing.md`](../content-type-routing.md) 的 Region Inventory 判断该区域属于哪种内容类型、在什么 Surface**：Persuade / Experience 不默认两列 `dl` 或三线表格；Read / 法务 / 设置说明可以平铺，但要显式标 `plain-by-intent`（见母题 31）。

**卡片速览**：每张卡包含 `slug`、标题、规范角色、关键词与一段可直接改写的纯 UX/UI 提示词；标 ★ 的 6 张为精选高复用卡。提示词里的所有内容词均为角色占位（主标题词 / 主视觉 / 数据指标 / 证言 / 列表 / 表单 / 页脚等），颜色只写语义/色相关系；使用时全部映射为目标项目真实内容与设计 token。

---

## 2. 按问题选型

| 用户问题 / 目标 | 优先维度 | 推荐候选（先看 1–2 个） |
|---|---|---|
| 首屏太平、定位失焦、缺少第一印象 | 首屏舞台 | `goodgarms-centered-opposing-hero` ★、`notion-hero-live-workspace`、`studioloop-diagonal-conveyor`、`lxl-nightbreeze-split-hero`、`provence-serif-editorial-hero` |
| 用户不会逛、找不到商品/服务/内容 | 导航与筛选 | `goodgarms-typographic-cloud`、`northeasttomato-sku-catalog-grid`、`ui8-dark-asset-filter-grid`、`leafline-pastel-service-grid` ★、`ysabella-marquee-filter-ribbon` |
| 作品、案例或商品陈列显得普通 | 陈列与卡片 | `trevornoah-curled-paper-card` ★、`hazel-chenmo-borderless-era-works`、`filip-qixu-sheet-strip-morph`、`ysabella-dense-chroma-bento`、`filip-yinjian-proof-sheet-matrix` |
| 卖点像千篇一律的圆角卡片网格 | 信息与转化 | `goodgarms-borderless-value-matrix` ★、`notion-context-connector-bridge`、`longeva-clinical-step-compare`、`goodgarms-liangwu-tilted-ribbon-audit` |
| 价格/套餐/档位难比较 | 信息与转化 | `freshfold-pricing-ledger`、`draftr-mozhu-dark-power-pricing`、`heron-gongdu-budget-ledger`、`flexora-zhengshi-sticky-pricing-cascade`、`ui8-bento-pass-banner` |
| 流程/步骤没节奏、像说明书 | 交互与流程 | `statehouse-shixia-paperclip-steps`、`brightpath-shiyue-staggered-steps-guarantees`、`freshfold-steps-bento-areas`、`markfolio-yanzhi-process-deck`、`visaro-crateway-steps-bridge-stub` |
| 长页面滚动松散、章节之间没有停顿 | 交互与流程 | `standalone-chapter-snap-deck`（须保留长章节边缘放行与移动端关闭吸附）、`longeva-clinical-step-compare`、`lxl-nightbreeze-spotlight-deck` |
| 需要一个“边看边操作”的证明/配置区 | 交互与流程 | `heron-banchi-pattern-audit` ★、`heron-gongdu-floorplan-cad`、`filip-yinjian-filmstrip-inspector`、`kite-canvas-agent-selection-window` |
| 规范 / 规则 / 参数 / 清单区像说明书、两列定义列表平铺 | 陈列与卡片 / 交互与流程 / 信息与转化 | `teepin-portapu-stack-promises`、`heron-banchi-pattern-audit` ★、`longeva-clinical-step-compare`、`crevo-qiongtong-cobalt-wireframe-ledger`、`goodgarms-borderless-value-matrix` |
| 品牌宣言/评价没有记忆点 | 叙事与页脚 | `daylight-interrupted-manifesto` ★、`statehouse-shixia-spiral-notebook-quotes`、`brightpath-shiyue-star-pastel-reviews`、`hazel-chenmo-scroll-unblur-manifesto`、`moremud-mudline-staggered-zine` |
| 收尾弱、页脚只是普通链接列 | 叙事与页脚 | `crevo-jizhen-together-orb-footer`、`dermato-yingmu-feathered-lens-footer`、`habitline-yuxi-cloud-earth-qr-finale`、`pluto-jiwei-step-cards-footer`、`filip-yinjian-scribble-colophon` |

> **没有合适卡时**：不要退回默认 HTML 平铺。先读 [`../content-type-routing.md`](../content-type-routing.md) 的 Region Inventory 与 §5 无卡兜底协议（内容任务 → 结构锚点 → 交互模型 → 可验证信息 → 母题 01–30 工艺校验 → 不做什么），把新内容类型补进路由表；Read / 法务 / 设置说明的合理平铺要显式标 `plain-by-intent`。

---

## 3. 页面组合蓝图

> 蓝图是起点不是模板。优先选 3–5 张卡；每张卡都要能回答“它替目标页面解决了什么任务”。组合提示词按“首屏 → 中段 → 收束”的阅读动线排列。

### 3.1 电商与零售 / DTC 品牌站

- **首屏**：`northeasttomato-condensed-hero-marquee`（或 `goodgarms-liangwu-opposing-shelf-hero`）
- **发现**：`goodgarms-typographic-cloud`（或 `northeasttomato-sku-catalog-grid`）
- **陈列/价值**：`ysabella-dense-chroma-bento`（或 `goodgarms-borderless-value-matrix`）
- **收束**：`brightpath-shiyue-star-pastel-reviews`；有明确档位/订阅时再加 `freshfold-pricing-ledger`
- **组合逻辑**：大字/实物首屏负责气场与品类识别；分类词云或规整 SKU 网格负责“逛得动”；Bento 或无边框价值矩阵负责把卖点做出节奏；评价与票据账本负责消除顾虑并承接下单。
- **避免**：首屏跑马灯 + 筛选跑马灯同时常驻自动滚动；商品不足 4 个时硬上 4 列货架或 4 槽位筛选。

### 3.2 SaaS / AI / 工具产品

- **首屏**：`notion-hero-live-workspace`（需要真实可切换的产品界面状态；没有就换更克制的静态分栏模式）
- **价值主张**：`goodgarms-borderless-value-matrix`（或 `notion-context-connector-bridge`）
- **流程/证明**：`markfolio-yanzhi-process-deck`（或 `heron-banchi-pattern-audit`，当产品有可操作的诊断/配置流程时）
- **定价/转化**：`freshfold-pricing-ledger`（或 `ui8-typepress-bento-pass`、`draftr-mozhu-dark-power-pricing`）
- **收束**：`daylight-interrupted-manifesto` + 轻量页脚（或单独用 `crevo-jizhen-together-orb-footer`）
- **组合逻辑**：可操作应用窗把“产品是什么”变成可感知体验；无边框三栏讲清价值；流程叠卡或校核台把“如何工作”变成可跟随的步骤；定价与宣言/证言完成收束。
- **避免**：同时使用 `notion-hero-live-workspace` 和另一个全屏交互式首屏；工具型产品不要堆过多纸张拼贴/倾斜贴纸风格卡片，以免与专业信任感冲突。

### 3.3 摄影 / 视觉作品集 / 个人档案

- **首屏**：`lxl-nightbreeze-split-hero`（或 `ui8-featured-mosaic-hero`）
- **浏览**：`moremud-mudline-drag-lookbook`（或 `ysabella-marquee-filter-ribbon`）
- **陈列**：`filip-qixu-sheet-strip-morph`（或 `filip-yinjian-proof-sheet-matrix`）
- **查看器**：`filip-yinjian-filmstrip-inspector`（或 `filip-qixu-mini-ruler-plate-viewer`）
- **收束**：`filip-yinjian-scribble-colophon`（或 `dermato-yingmu-feathered-lens-footer`）
- **组合逻辑**：分屏人像/字标首屏建立作者气质；拖拽刊物滑道或筛选丝带让作品可探索；矩阵↔长卷形变或印样矩阵制造画廊级节奏；胶片缩略尺查看器提供“认真看一张”的深度；手绘微注/羽化页脚收尾。
- **避免**：图库只有 2–3 张真实作品时硬套无限长卷或 4 列矩阵；动态形变和图库拖拽抢同一个视口焦点。

### 3.4 空间 / 文旅 / 酒店民宿 / 线下体验

- **首屏**：`cabino-pine-linen-hero`（或 `provence-serif-editorial-hero`、`daylight-inset-amber-hero`）
- **浏览**：`cabino-qingmo-clothesline-polaroids`（或 `moremud-mudline-drag-lookbook`）
- **空间/设施陈列**：`cabino-baiya-dark-slate-glass-amenities`（或 `cabino-dual-unit-gallery`）
- **价格/预订**：`cabino-seasonal-rates-daysout`（或 `heron-banchi-titleblock-cta`）
- **收束**：`dermato-suyou-feathered-bottle-footer`（或 `visaro-suyi-draggable-dotted-globe`、`habitline-yuxi-cloud-earth-qr-finale`）
- **组合逻辑**：粘性分栏+交错图柱把“空间氛围”做出呼吸感；可拖拽/晒衣绳画廊降低浏览门槛；深色画廊或磨砂设施卡承载细节；明码算价/配置块承接预订；羽化收尾或可拖拽地球强化目的地记忆。
- **避免**：深色画廊与深色首屏连在一起丢失明暗节奏；未提供真实房型/价格/设施数据却做“实时算价”。

### 3.5 教育与本地服务 / 预约咨询

- **首屏**：`leafline-hero-ticker`（或 `freshfold-hero-floating-cards`、`bewellfed-chongxian-circle-cutout-hero`）
- **服务矩阵**：`leafline-pastel-service-grid` ★
- **流程/保障**：`brightpath-shiyue-staggered-steps-guarantees`（或 `statehouse-shixia-paperclip-steps`）
- **套餐/预约**：`leafline-plans-areas-quote`（或 `heron-gongdu-budget-ledger`）
- **口碑/收束**：`brightpath-shiyue-star-pastel-reviews`（或 `statehouse-shixia-spiral-notebook-quotes`）
- **组合逻辑**：明亮有温度的首屏降低距离感；四色服务卡让服务项一眼可区分；交错步骤卡把过程变得可信；档位/算价器减少咨询摩擦；评价卡与页脚完成社会证明与行动入口。
- **避免**：服务项少于 4 个时硬套四色四列；保障步骤过多却全部挤进同屏。

### 3.6 品牌与出版 / 独立媒体 / 创意工作室

- **首屏**：`goodgarms-centered-opposing-hero` ★（或 `cult-folia-stencil-masthead`、`provence-serif-editorial-hero`）
- **发现/目录**：`goodgarms-typographic-cloud`（或 `cult-folia-archive-subscription`）
- **陈列**：`trevornoah-curled-paper-card` ★（或 `hazel-chenmo-borderless-era-works`）
- **叙事**：`daylight-interrupted-manifesto` ★（或 `hazel-chenmo-scroll-unblur-manifesto`）
- **收束**：`filip-yinjian-scribble-colophon`（或 `crevo-jizhen-together-orb-footer`）
- **组合逻辑**：居中大字与对向竖幅巡展建立刊物气场；分类词云或往期索引组织内容体系；折角纸卡/无框作品网格提供编辑感；宣言段与微注/替字页脚把品牌观点收束成记忆点。
- **避免**：把排版实验堆满所有区域导致没有安静段落；宣言段又长又密却不给足留白。

### 3.7 通用创意 / 活动发布页（可选）

- **首屏**：`studioloop-diagonal-conveyor`（或 `statehouse-shixia-wax-binder-hero`）
- **陈列**：`lxl-nightbreeze-spotlight-deck`（或 `ui8-featured-mosaic-hero`）
- **交互/流程**：`heron-banchi-pattern-audit` ★（或 `brightpath-shiyue-staggered-steps-guarantees`）
- **收束**：`daylight-interrupted-manifesto` ★（或 `crevo-jizhen-together-orb-footer`）
- **组合逻辑**：一个高辨识度动态首屏 + 一个静态强陈列区形成动静对比；一个可操作区块增加参与感；一个观点/收束段落留下记忆。全页只保留一个常驻自动循环动效。

---

## 4. 组合与冲突规则

1. **动效预算**：同一视口只允许 1 个主视觉机制；全页最多 1 个常驻自动循环（无限跑马灯/自动轮播/持续旋转）；不要叠加两个 scroll-jacking / 全屏锁定结构；若首屏是动态舞台，中段至少留 1–2 个静态克制区块作为呼吸。
2. **角色顺序**：默认按 `首屏舞台 → 导航与筛选 → 陈列与卡片 / 信息与转化 → 交互与流程 → 叙事与页脚` 组织；不要在没有首屏定位的情况下直接堆陈列；不要在页脚后再塞强转化模块。
3. **同维上限**：同一规范角色最多选 2 张，且任务不能重叠（例如“价值矩阵 + 定价账本”可以，“两个价值矩阵”不行）；相邻区域不要使用相同构图语法（例如连续两个 3 列无边框网格）。
4. **密度匹配**：数据密集工具/后台/长表单优先克制型卡片（`goodgarms-borderless-value-matrix`、`filip-yinjian-proof-sheet-matrix`、`freshfold-pricing-ledger`、`ui8-dark-asset-filter-grid`、`notion-hero-live-workspace`）；强手工感/倾斜拼贴/纸张拟物卡片更适合品牌与内容型页面。
5. **内容门槛**：4 列/4 槽位需要 ≥4 个真实条目；3 档方案需要 3 个真实档位；前后对比滑块需要真实两组素材；交互工作台需要真实多状态数据；滚动分镜需要足够长的章节内容。不满足就降级为单列、双列或静态展示，不要用假数据填满。
6. **已有品牌优先**：目标项目已有完整设计系统时，先映射到其令牌与组件，不另起一套视觉语言；如果现有品牌风格已很强，最多引入 1 个强风格设计点作为“破局点”，其余保持系统内克制复用。

---

## 5. 跨项目适配协议

1. **映射令牌**：把卡片里的比例/间距/圆角/动效时长与语义色角色换算成目标项目的字体尺度、间距、圆角、动效 token 与语义色；卡片不是新主题，不覆盖目标 design tokens。
2. **填充目标内容**：把卡片的内容角色占位（标题词、主视觉/图组、人物/产品图、数据指标/年份、证言/对话气泡、列表、表单、页脚等）逐项替换为目标项目的真实内容与文案；来源案例的业务、品牌名、行业名词、示例文案、虚构数字、品牌化颜色名均不得进入结果；目标缺少真实内容时用诚实占位并进入替换清单。
3. **替换全部素材**：文案、数据指标、Logo、图片、图标、字体与品牌名全部来自目标项目或明确占位符；不要保留任何参考站品牌元素。
4. **保留机制**：只保留构图比例、层级主次、留白节奏、交互触发与反馈、动效与降级规则；不要复制具体类名、代码结构或来源案例实例。
5. **响应式与降级**：桌面 → 390px 窄屏，多列降为 1–2 列、隐藏辅助标签但保留主信息与主行动；持续动画可暂停；减弱动态偏好下切换静态清晰态；不强制移动端吸附/锁定滚动；无横向溢出。
6. **可访问性**：交互元素可键盘到达并有清晰焦点态；拖拽/滑块类交互同时提供按钮或键盘替代；对比度由目标品牌色保证可读；图片有替代文本。

---

## 6. 卡片字段与维护约定

- `slug`：稳定检索/来源追溯 ID（前缀可能是来源 slug，不属于提示词内容）；改标题/关键词/提示词时不要改 slug，避免蓝图与外部引用断裂。
- `### \`slug\` · 标题 ★`：标题是纯模式名（不含来源品牌/行业/示例文案），不是目标业务标题；★ 为精选标记。
- `**角色**`：归一后的六维角色；`**关键词**`：纯 UX/UI 检索短标签（不含品牌/行业/颜色品牌名）。
- `**提示词**`：按“体验模式 + 核心体验 + 构图与层次 + 交互与动态手感 + 避坑红线 + 复用边界”组织，可直接作为单区域提示词底稿；组合时按 [SKILL.md](../../SKILL.md) 模板补齐全局约束。
- **新增/修改设计点硬规则**：只用纯 UX/UI 体验语言与内容角色占位；**禁止**来源品牌/站点/产品名/英文标语/人名、行业或业务流程名词（如海工、风电、口岸、剧组、水疗等）、来源业务隐喻、示例文案/虚构数据/具体业务指标、品牌化颜色名（如电钴/钨橙/朱红）；颜色写语义/色相角色，图像写通用图像角色；**禁止**写入 CSS/JS/框架/类名/十六进制色值/参考站品牌名或 Logo。保持每张卡短小，不复制演示代码。
- **校验**：每次修改后检查卡片数量（47/39/40/23/12/26）、slug/目录标题一致、链接/围栏、禁用词扫描（来源产品名/行业词/品牌色名/业务数据）与纯提示词结构；原始来源业务信息只保留在 `src/data/design-points.json` 等研究数据中，不进入卡片与提示词。
