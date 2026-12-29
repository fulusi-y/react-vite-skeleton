# 设计模型（Design Model）：区域画像 → 形态语法 → 形态卡 / 工艺准则

> 版本 3.12.0 起。**Stage 3 第一步必读**。本文件是「区域该长成什么形态」的唯一权威；工艺准则与形态卡各管一段，不互相替代。
> 一句话：**先描述区域（Region Profile），再用语法槽位组合形态（Form Grammar），用形态卡当样例、用工艺准则校验，最后在 Region Inventory 里落成可验收的记录。**

## 0. 为什么需要模型

设计点库过去的组织方式混了四种不同的知识，导致三种常见失败：

| 过去混在一起的东西 | 实际是什么 | 失败表现 |
| --- | --- | --- |
| 「设计点」清单 | 工艺准则（做得好不好） | 被当成形态选择器，选完 4–8 条仍然不知道区域该长什么样 |
| 187 张参考卡 | 别人组合好的形态样例（marketing 语境） | 非展示类区域（规范/设置/状态/数据表）找不到整卡，就退回默认 HTML |
| 选型表 | 营销问题的查表 | 覆盖不了常见内容类型 |
| 区域形态本身 | 从未被单独建模 | 没有「这个区域是什么内容、什么任务、该用什么形态」这一步 |

去业务化（不绑定参考项目的品牌/行业/文案）只解决了「不照搬表皮」，没有解决「没有模型」：卡片仍然是整块的 landing 组合，没有拆成可重组的部分，也没有区分「描述问题」「选择形态」「校验质量」「参考样例」。本文件补的就是这层抽象。

## 1. 四个概念与边界

```text
Region Profile（区域画像）        —— 问题/输入：这个区域是什么
        │  查附录 A（内容类型 → 形态建议）或按附录 B 合成
        ▼
Form Grammar（形态语法）          —— 解空间：四个正交槽位组合出形态
        │  参考
        ▼
Form Cards（形态卡，187 张）      —— 样例：别人组合过的形态（可只借一个槽位）
        │  校验
        ▼
Craft Criteria（工艺准则，30 条） —— 质量镜头：做得好不好
        │  记录
        ▼
Region Inventory（区域形态清单）  —— 过程产物：每个区域的画像 + 形态 + 依据
```

| 概念 | 回答什么 | 不是什么 | 文件 |
| --- | --- | --- | --- |
| **Region Profile 区域画像** | 这个区域是什么：Surface / 内容类型 / 用户任务 / 体量与状态 / 约束 | 不是设计决策，不直接对应卡片 | 本文件 §2 |
| **Form Grammar 形态语法** | 形态由哪些正交槽位组成：结构锚点 / 交互模型 / 证据层 / 工艺处理 | 不是风格模板，不规定具体长相 | 本文件 §3 |
| **Form Cards 形态卡** | 别人怎么组合过：187 张去品牌、去行业的构图实例 | 不是模板、不是选型表、不是模型本身 | [`form-cards/overview.md`](form-cards/overview.md) |
| **Craft Criteria 工艺准则** | 做得好不好：焦点、比例、空间、字体、色彩、动效、状态、文案、适配、系统、品质 | 不选形态，只校验与细化形态 | [`craft-criteria.md`](craft-criteria.md) |

**模型公理（贯穿所有文件）**

- **L1 形态必须被选择，不能默认继承 HTML。** `<dl>` / `<ul>` / `<table>` / `<p>` / `<form>` 是待定实现，不是默认形态；写它们之前必须在 Region Inventory 里给出形态或 `plain-by-intent`。
- **L2 平铺是合法形态，不是失败。** 是否合法由 Surface + 用户任务决定（Read / 法务 / 设置说明可以平铺；Persuade / Experience 不允许未声明平铺）。
- **L3 卡片是样例，不是模板。** 卡片回答「别人怎么组合过」，不回答「你该用什么」；可以只借一张卡的一个槽位（结构、交互或证据），不整体搬。
- **L4 工艺准则不选形态，只校验形态。** 准则与上游冲突时，UX Contract / Foundation Contract / Direction Plan / Motion Plan 优先。
- **L5 形态由槽位组合，不从卡里整体搬。** 没有整卡合适时，按附录 B 合成；合成结果回填附录 A。
- **L6 每个区域都要有画像与形态记录。** 没有 Region Inventory 行的区域视为未设计，不是「默认通过」。

## 2. Region Profile（区域画像）

每个区域先填画像，再谈形态：

| 字段 | 取值 | 说明 |
| --- | --- | --- |
| **Surface** | `Persuade` / `Experience` / `Operate` / `Read` / `Utility` | 决定密度、表达、动效预算与平铺是否合法（§4） |
| **Content Kind 内容类型** | 规范/规则、数据表/台账、表单/设置、状态、文档/FAQ、搜索/筛选、账户/计费、活动/通知、分析/图表、引导/步骤、定价/对比、媒体/画廊、时间线、首屏/收尾（可扩展） | 决定默认失败模式与常用槽位；完整表见附录 A |
| **User Task 用户任务** | 定位 / 对照 / 核对 / 操作 / 阅读 / 决策 | 一个区域只留一个主任务；任务不同，交互模型不同 |
| **Volume & State 体量与状态** | 0 / 1 / 多；静态 / 实时；空 / 加载 / 错 / 成功 / 部分 / 无权限 / 离线 | 决定证据层与状态覆盖，不决定结构 |
| **Constraints 约束** | 密度、动效预算、真实数据可得性、a11y、合规、技术栈 | 来自 Foundation Contract / Direction Plan / Motion Plan |

## 3. Form Grammar（形态语法）

形态 = 四个槽位的组合。槽位正交，可单独借用；不要从卡片整体照搬。

### 3.1 Structure Anchor 结构锚点（空间怎么组织）

叠层（layered stack）· 步骤（steps）· 编号索引（numbered index）· 矩阵 / 对照轴（matrix / axis）· 时间轴（timeline）· 网格（grid）· 分栏 / 分屏（split）· 目录树（directory / tree）· 画布（canvas）· 定义列表（definition list，仅 `plain-by-intent`）

### 3.2 Interaction Model 交互模型（用户怎么动）

阅读 / 滚动（read）· 选择切换（select / tab）· 展开收起（expand / accordion）· 筛选搜索（filter / search）· 拖拽 / 擦拭（drag / scrub）· 行内编辑（inline edit）· 采纳应用（adopt / apply）· 运行 / 模拟（run / simulate）

规则：一个区域只选一个主交互；键盘可达（Tab / 方向键 / Home / End / Esc）；减弱动效下有等价静态。

### 3.3 Evidence Layer 证据层（凭什么可信 / 可核对）

值（取值、数量）· 状态（通过 / 失败 / 待处理 / 已完成）· 来源或守护（文件、脚本、检查项、时间）· 差异（前后、版本、对比）· 下一步（行动、恢复路径）。  
状态覆盖：空 / 加载 / 错 / 成功 / 部分 / 无权限 / 离线——按区域实际需要覆盖，不能只有理想态。

### 3.4 Craft Treatment 工艺处理（由 Craft Criteria 约束）

字体角色、色彩角色、间距节奏、材质与层次、动效、响应式折叠。  
工艺处理受 Surface 预算（§4）与 `craft-criteria.md` 的 30 条准则约束；它不决定形态，只决定形态的完成度。

## 4. Surface 预算

| Surface | 密度 | 表达 / 形态自由度 | 动效预算 | 平铺（`plain-by-intent`） |
| --- | --- | --- | --- | --- |
| Persuade / Experience | 舒展 | 高：可做装置、可对照、可核对、可操作 | 可有一个编排时刻 | 不允许未声明平铺 |
| Operate | 紧凑 | 中：可扫描、可定位、可批量 / 行内操作 | 只做反馈与连续性 | 仅限设置项说明等局部 |
| Read | 可读优先 | 低：目录、锚点、编号、层级 | 只做反馈与进度 | 合法默认（需标 `plain-by-intent`） |
| Utility | 极简 | 最低：即时完成 | 即时 | 合法默认 |

## 5. Form Cards（形态卡）怎么用

- 每张卡是「某类内容在某个 Surface 下的一组槽位组合」的实例，来自展示/营销/作品集类参考页，已去品牌、去行业、去示例文案；卡片结构见 [`form-cards/overview.md`](form-cards/overview.md)。
- **整卡匹配**：区域画像与卡片的 Surface / 内容类型 / 任务接近时，可整体参考其结构、交互、证据与工艺节奏（仍要替换为真实内容与语义 token）。
- **槽位借用**：没有整卡时，只借需要的槽位——例如规范区借 `teepin-portapu-stack-promises` 的「叠层结构 + 参数面板」、借 `heron-banchi-pattern-audit` 的「逐项核对 + 采纳反馈」、借 `crevo-qiongtong-cobalt-wireframe-ledger` 的「编号发丝列表」。
- **卡片不是路由表**：不要用「搜不到卡」当作退回默认 HTML 的理由；没有整卡就走附录 B 合成。
- 卡片库的六个维度（hero / nav / showcase / value / interactive / narrative）是**来源语境的分类**，不是通用内容类型分类；非展示类内容请用附录 A 的 Content Kind。

## 6. Region Inventory（区域形态清单，Stage 3 第一步）

实现前（Prompt-only 在写提示词前）列出页面每个区域：

| 区域 | Surface | Content Kind | User Task | 默认实现 | Structure | Interaction | Evidence | 参考卡 / 准则 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 例：`#system` 规范 | Persuade | 规范 / 规则 | 定位 + 核对 | 两列 `dl` | 三层叠层 | 选择切换 | 令牌取值 + 守护脚本 | `teepin-portapu-stack-promises` / 准则 09、12、15 | — |
| 例：设置 · 外观 | Operate | 表单 / 设置 | 操作 + 即时预览 | 表单行 | 分组 | 行内编辑 + 选择 | 当前值 + 保存状态 | 准则 17、19 | — |
| 例：帮助文档正文 | Read | 文档 | 阅读 + 查阅 | 标题 + 段落 + 目录 | 目录 | 阅读 | 锚点 | 准则 07、11 | `plain-by-intent`：查阅优先 |

规则：

1. **每个区域都要有行**；漏掉区域等于默认放行。
2. **默认实现是 `dl` / `ul` / `table` / `p` / `form` 的区域必须二选一**：按形态语法给出 Structure / Interaction / Evidence，或在备注标 `plain-by-intent` + 理由。
3. **一个区域一个主任务**；任务写清是定位、对照、核对、操作、阅读还是决策。
4. **形态写成可验收的动作**（切换 / 展开 / 筛选 / 输入 / 拖动 / 采纳），不是「更高级一点」。
5. **证据层必须有可验证信息**：取值、状态、来源 / 守护、数量、时间；不要只有解释句。

## 7. 附录 A · Content Kind → 形态建议表

| Content Kind | 常见平庸默认 | User Task | 建议 Structure / Interaction / Evidence（按 Surface） | 可借槽位的卡 / 准则 |
| --- | --- | --- | --- | --- |
| 规范 / 规则 / 参数 / 清单 | 两列 `dl`、三线表格 | 定位 + 对照 + 核对 | Persuade：叠层或步骤 + 选择切换 + 取值/守护；Operate：编号可筛选表 + 状态；Read：编号定义列表 + 锚点（`plain-by-intent`） | `teepin-portapu-stack-promises`、`heron-banchi-pattern-audit`、`longeva-clinical-step-compare`、`crevo-qiongtong-cobalt-wireframe-ledger`；准则 09 / 12 / 15 |
| 数据表 / 台账 / 明细 / 报表 | 普通 `<table>` 全量平铺 | 扫描 + 对比 + 定位 | Operate：列角色对齐、tabular 数字、筛选、行内操作、空/加载/错；Persuade：摘要指标 + 对照；Read：可折叠明细 | `goodgarms-borderless-value-matrix`、`heron-gongdu-budget-ledger`；准则 15 / 19 / 22 |
| 表单 / 设置 / 偏好 / 配置 | 无分组字段堆叠、保存无反馈 | 操作 + 确认 + 恢复 | 分组 + 控件 + 即时预览或保存状态；危险操作单独分区；Utility 单列 | `surface-component-playbook.md` 表单与状态；准则 17 / 19 |
| 状态：空 / 错误 / 加载 / 成功 / 无权限 / 离线 | 空白、转圈、只有「出错了」 | 理解 + 恢复 | 原因 + 下一步 + 主行动；骨架匹配布局；错误给修复；无权限给申请路径 | `surface-component-playbook.md`；准则 19 |
| 文档 / 帮助 / FAQ / 更新日志 | 大段文字 + 折叠 FAQ | 查阅 + 扫读 | 目录 / 锚点 + 短段落 + 编号；FAQ 保留展开状态；更新日志用版本时间线 | `northeasttomato-cannery-faq-modal`；准则 07 / 11 / 20 |
| 搜索 / 筛选 / 结果 / 目录 | 一排下拉 + 列表无反馈 | 缩小范围 + 定位 | 筛选 chips / 分段 + 结果数 + 清除 + 空态 + 状态同步 | `northeasttomato-sku-catalog-grid`、`goodgarms-typographic-cloud`；准则 22 |
| 账户 / 权限 / 计费 / 安全 | 零散字段、隐藏费用或取消入口 | 理解 + 控制 + 信任 | 分组分区 + 当前状态 + 变更后果 + 可逆；计费明细透明 | `freshfold-pricing-ledger`；准则 21 / 24 / 26 |
| 活动 / 通知 / 消息 / 评论 / 协作 | 无时间线的纯列表 | 追踪 + 归属 + 行动 | 时间分组 + 对象 + 操作者 + 可撤销；未读 / 已读区分 | `crevo-jizhen-chat-bubbles-quotes`；准则 17 / 19 |
| 分析 / 仪表盘 / 图表 / 指标 | 大数字卡阵 + 装饰图表 | 比较 + 趋势 + 定位 | 指标（值 + 变化 + 口径）+ 图表（轴 / 单位 / 图例）+ 时间范围 + 数据表替代 | `longeva-biomarker-sample-card`；准则 12 / 15 / 24 |
| 引导 / 步骤 / 进度 / 向导 | 静态 01 / 02 / 03 卡片 | 跟随 + 知道进度 | 步骤条 + 当前 / 已完成 / 未开始 + 可返回 + 保存草稿 | `brightpath-shiyue-staggered-steps-guarantees`；准则 18 / 20 / 21 |
| 定价 / 套餐 / 对比 / 价值证明 | 三张等大卖点卡、假评价 | 比较 + 决策 | 对照矩阵或账本 + 推荐档 + 透明明细 + 真实证据 | `freshfold-pricing-ledger`、`goodgarms-borderless-value-matrix`；准则 24 |
| 媒体 / 画廊 / 素材 / 案例陈列 | 等大圆角卡片网格 | 浏览 + 聚焦 + 选择 | 主推 + 次要、统一裁切、悬停聚焦、查看器；Operate 用缩略尺或列表 | `filip-yinjian-proof-sheet-matrix`、`filip-qixu-sheet-strip-morph`；准则 14 / 23 |
| 时间线 / 版本 / 里程碑 | 竖线 + 圆点列表 | 顺序 + 时间 + 当前 | 时间轴 / 分组 + 当前节点 + 按类型筛选；Read 用版本锚点 | `oven-zhuoyi-split-timeline`；准则 20 |
| 首屏 / 宣言 / 收尾 / 页脚 | 居中大标题 + 双按钮 + 链接列 | 第一印象 + 收束 | 见形态卡 hero / narrative 维度；收尾单一行动 + 签名装置 | `form-cards/01-hero-stage.md`、`06-narrative-footer.md`；准则 01 / 05 / 25 |

表里没列到的 Content Kind：按附录 B 合成，并把新类型补进本表。

## 8. 附录 B · 无卡兜底协议（Compose when no card fits）

1. **写清画像**：Surface + Content Kind + User Task + Volume & State。
2. **选 Structure**：叠层、步骤、编号、时间轴、对照轴、网格、目录。
3. **选 Interaction**：切换、展开、筛选、拖动、采纳、输入；只选一个主交互，键盘可达。
4. **定 Evidence**：每项给可验证信息（取值、状态、来源 / 守护、时间、数量），并覆盖必要状态。
5. **套 Craft**：用 `craft-criteria.md` 的 30 条准则过一遍焦点、比例、分组、字体、色彩、动效、移动、a11y。
6. **写清「不做什么」**：不堆装饰、不循环动画、不为装置而装置。
7. **判断平铺**：Read 文档、法务条款、设置项说明、脚注可以平铺，在 Region Inventory 标 `plain-by-intent` 并写理由；Persuade / Experience 不允许未声明平铺。

## 9. 反模式（按模型归类）

- **跳过画像**：不写 Surface / Content Kind / User Task，直接翻卡片或直接写 HTML。
- **跳过语法直接抄卡**：把营销卡的整体构图硬套到规范 / 设置 / 状态区域。
- **默认 HTML 平铺**：`dl` / `ul` / `table` / `p` / `form` 没有形态依据也没有 `plain-by-intent`。
- **只有解释没有证据**：条目只有形容词，没有取值、状态、来源或下一步。
- **Read 强加装置**：文档、法务、设置说明里加拖拽、视差、强制动画；**Operate 做表演**。
- **把准则当形态**：选完 4–8 条准则就认为区域已设计。
- **为装置而装置**：新增无消费方的动效令牌、循环装饰动画（见 [`motion-and-choreography.md`](motion-and-choreography.md)）。

## 10. 验证（Gate B2 抽查）

- Region Inventory 覆盖页面全部区域，每行有画像 + 形态槽位；默认 HTML 都有形态依据或 `plain-by-intent`。
- Persuade / Experience 无未声明平铺；Operate 可扫描、可定位、带状态；Read 便于查阅而不是为装置而装置。
- 主交互键盘可完成（Tab / 方向键 / Home / End / Esc），焦点可见；减弱动效下内容完整可见。
- 320 / 390 / 768 / 1440 无横向溢出；长文案、多条目、空数据不破版。

## 11. 术语表（旧 → 新）

| 旧称 | 新称 | 说明 |
| --- | --- | --- |
| 设计点（笼统） | **设计模型 Design Model** | 本文件；整体方法 |
| 母题 01–30 | **工艺准则 Craft Criteria** | [`craft-criteria.md`](craft-criteria.md)；只校验，不选形态 |
| 31 号母题 | 模型公理 L1 / L2 | 升为模型层规则，不再混在工艺准则里 |
| 187 卡 | **形态卡 Form Cards** | [`form-cards/overview.md`](form-cards/overview.md)；样例，不是模板 |
| 内容类型路由表 | 附录 A · Content Kind → 形态建议表 | 本文件 §7 |
| Region Inventory | **区域形态清单 Region Inventory** | 列含画像 + 形态槽位（§6） |
