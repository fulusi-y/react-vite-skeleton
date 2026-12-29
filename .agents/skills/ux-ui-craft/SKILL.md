---
name: ux-ui-craft
description: "UX 优先的 UX/UI 设计、审查与优化：先做设计系统/Token 地基与用户任务、信息架构、交互形式、任务流状态、核心聚焦，再做视觉方向/工艺，再做动效与连续性编排（Motion Plan / Gate M），含 Gate S/A/B1/M/B2 独立审查返工，覆盖新旧项目、多 Surface、提示词或实现。"
metadata:
  version: "3.11.0"
---

# UX/UI Craft · UX 优先的设计、审查与优化

> **设计点只是辅助参考，不是流程驱动。** 真实顺序：先理解产品/用户并审计**设计系统/Token/组件地基**（Stage 0.5：现有 Source of Truth、继承/修复/重建/隔离决策）→ 定 UX、信息架构（IA）、页面组织、任务流、内容与状态 → 再做视觉方向、排版/材质 → 再做**动效与连续性编排**（Stage 2.5 Motion Plan：路由/视图/浮层/列表/主题/滚动）→ 需要时用设计点把表达具象化/找变体 → 验证（先 UX/地基，再视觉，再动效连续性）。**不在地基不规范的代码上直接打页面补丁；也不把动效留到“最后加点糖”或把克制误解为静止。**

## 能做什么 / 不做什么

- **能做**：新项目/新页面/新模块设计；旧项目 UX/IA 诊断、审查、局部优化、改版；单组件；**Design System / Token / 组件原语审计与安全修复（继承/修复/重建/隔离迁移）**；多 Surface 产品（管理端 + Portal + 文档 + 微件）的边界划分；输出可复制提示词；在目标项目现有技术栈内落地实现并验证。
- **不做**：纯后端/API/数据库/非视觉逻辑；1:1 像素克隆参考站；跳过 UX/IA 直接用视觉/设计点堆页面；把设计点当模板或让设计点反向改坏真实任务流；**不在脏 Token/重复组件/平行样式系统上硬修页面（越修越乱）**；暗黑模式/欺骗性转化/编造证据。

## 核心原则（优先级从高到低）

1. **Brief 与产品事实优先**：定位、用户、真实内容、品牌约束、合规/技术/性能限制高于任何模式偏好；先明确业务目标 + 用户 Job + 成功指标/可测信号；不为了展示技法把需求改成自己的作品。
2. **UX / IA / 交互形式先行，视觉在后**：先判断用户任务、内容优先级、IA/导航、页面组织、**同一功能选什么交互形式**（inline/drawer/modal/steps/tabs/table/cards/筛选/对比等）、任务流、状态与认知负荷；骨架不合理时，禁止用视觉风格、设计点、渐变/动效去掩盖。旧项目先做 UX 诊断，再做视觉诊断。
3. **设计点只是辅助，但区域形态必须先过一遍**：`core-design-points.md` 31 母题只用于 UX 与视觉方向确定后的具象化/防漏；**当需要某个功能或区域“怎么设计”的具体做法/参考变体时，才去查它或 187 卡（可选辅助，不是每步必读）**。但 **Stage 3 必须先用 `content-type-routing.md` 做 Region Inventory**：每个区域标出 Surface、内容类型与用户任务；默认实现是 `dl` / `ul` / `table` / `p` / `form` 的区域，要么换成路由表里的机制，要么标 `plain-by-intent` 并写理由（仅限 Read 文档、法务条款、设置项说明等以查阅为先的场景）。看似简单的规范、设置、状态、数据表同样要过这一关，不能默认两列 `dl` 或表格平铺（母题 31）。设计点不能决定 IA/交互形式/任务流，也不能反向改坏 UX Contract；冲突时 UX 优先。
4. **最小充分干预与保护**：Optimize 优先 L1 打磨→L2 区域重构→L3 页面重排→L4 改版/新建；不改范围外内容；改版保留产品真相、功能、真实内容、路由/SEO、表单字段、analytics、法务、已有 a11y 与有效品牌资产（需改先说明/获批）。
5. **真正的呼吸感来自五杠杆**：内容密度取舍、模块大小/比例变化、单一清晰焦点、字体尺度与行长、容器克制；不是把间距全放大，也不是等大圆角卡片网格或套娃边框。
6. **保留 vs 改版**：优化/打磨保留旧身份、行为、文案与范围外内容；改版把旧 look 当证据而非模板，不半旧半新拼贴；不要用视觉重设丢掉产品真相。
7. **多 Surface 共享品牌 DNA、分治语法**：同一产品可同时有 Operate 管理端、Portal 门户（Persuade/Experience）、Read 文档、Utility 微件；判断单位是“路由/屏幕/区域的主要任务”，不是公司行业/入口来源。共用品牌 tokens/字体/语气/质量底线；不共用壳层/密度/动效预算/布局骨架。混合屏先定主导 Surface 再拆区域，详见 `surface-component-playbook.md` §0。
8. **设计点不按行业/领域设限（且卡片已去业务化）**：187 张变体卡已清洗为纯 UX/UI 提示词与内容角色占位，不含来源品牌、行业名词、示例文案、虚构数据或品牌化颜色名；`slug` 仅是来源追溯 ID。按机制跨领域复用（如编号明细表→计费/管理列表、图版墙→素材库、宣言排版→文档/更新日志、对比滑块→QA 对照），把所有角色占位替换成目标项目真实内容/图像/语义色/文案，按 Surface 调密度/装饰/动效；不因旧示例行业拒绝，也不照搬任何来源案例或品牌皮肤。
9. **真实内容、透明与文案即设计**：素材列 `real / pictures / absent`；绝不编造数字/引述/评价/Logo/案例/假截图；**素材/Logo/评价/案例/肖像/字体需有真实来源与授权**；隐私最小化（只收必要信息，敏感数据不进 URL/日志/前端存储，追踪遵循同意）；文案先于版式，CTA=动词+对象且同意图同名，错误说明问题+修复，空状态给行动；价格/费用/续费/取消/隐私同意清楚可逆，**禁止暗黑模式**（假倒计时/假库存/假折扣、默认勾选、隐藏费用、confirm-shaming、隐藏取消退订注销、误导按钮层级）；去空话营销词/假人名/假数据/AI 腔。
10. **反默认 + Clean ≠ Premium + 现代≠堆特效**：Create/Redesign 先写 Direction Plan 并做两遍式反默认/两高度检查；避免 2026 新套路（奶油衬线+陶土、近黑+酸绿、等大卡片套件、每段 eyebrow/中点 meta/装饰箭头等）与过时廉价默认（边框汤/静态理想态/hover-only/默认弹窗/桌面硬压移动）。但现代 UX/UI 不是堆特效或为创新牺牲效率：保留必要的熟悉约定（标准控件/高风险确认/导航当前态/tabular 数字），用更合理的交互形式 + 现代 craft（层级/留白/字体/材质/真实素材/状态/反馈/响应式）升级执行。修边框/token/状态只得到“干净”；若仍平庸/模板/没呼吸/没艺术感，必须升级 L2/L3 重构构图/节奏/字体/图像/签名，而不是继续 L1 微调或加装饰。Reflex 默认可按“例外协议”豁免并记录（规则/代价/范围/验证），**Hard Floor 不可豁免**。
11. **动效是独立第三层（UX → UI → Motion），可访问性/性能/移动是底线**：先分清三类职责——**反馈**（按压/开关/校验/加载→内容/计数，必需，≤100ms 第一反馈）、**连续性**（路由/视图/Tab/浮层/列表/主题/共享元素的进出与保留，必需，硬切即 Hard failure，不计入“一个 authored moment”预算）、**编排**（首屏分段揭示/滚动节拍/签名交互，有预算：每视口 ≤1 个或静止）。按表面定义动效性格与令牌（Admin 快/准/有方向；Portal 编辑式/分段/滚动驱动；Read 仅反馈与进度；Utility 即时），动效令牌由 Foundation Contract 绑定且不得是死令牌；退场必须存在且短于入场；禁止 scroll-jacking、强制吸附、每段统一 fadeInUp、每卡 hover scale、状态点 pulse、utility bounce；`prefers-reduced-motion` 与手动开关要给出**等价静态构图**（内容默认可见、无位移/视差/自动滚动，允许 ≤120ms 淡入或即时），不是简单把时长清零。细则见 `motion-and-choreography.md`。每视口 1 主焦点；全页至多 1 个常驻自动循环；交互可键盘/触摸；持续动画可暂停；Operate/Read 动效只做反馈与空间连续；320/375/390/768/1440 无溢出/遮挡/强制吸附；默认 **WCAG 2.2 AA**（对比/语义/focus 可见且不被遮挡/键盘全程/读屏/200% 缩放与 320px reflow/拖拽替代/登录/错误提示）；性能按 UX 预算（LCP ≤2.5s、INP ≤200ms、CLS ≤0.1，或项目值）。
12. **提示词与代码分离 / 验证靠看**：设计点卡是纯 UX/UI 提示词，不绑定框架/类名/色值/演示代码；Implement 用目标栈/设计令牌/真实素材，完成后按 `modern-craft-floor.md` Gate 0–4 实际渲染（先 UX 任务流后视觉）；Prompt-only 不假装已渲染：走 Gate B2-P 规格评审并附“执行后真实渲染验收清单”，未经验证不写“已验证”；Audit 只读不改；没证据不声称“已修复”。
13. **核心聚焦 + 三类独立 Reviewer Gate（防平铺、防发散、防廉价视觉）**：每页/每屏只允许一个主 Job、一个第一眼主焦点、一个主行动；拒绝等权平铺信息墙/多个竞争 CTA（3 秒/眯眼/去装饰测试，见 `ux-architecture-playbook.md` §6.6）。每个阶段出口必须过独立 Reviewer Gate：**Gate A UX Focus Gate**（Stage 1 后，PASS 才进视觉）→ **Gate B1 Visual Direction Gate**（Direction Plan 后、整页构建前，审视觉方向/色彩/字体/布局/材质/动效方案是否专业可行）→ **Gate B2 Visual Craft & Render Gate**（视觉/实现后，按真实渲染审焦点/方向落实/色彩/字体/间距/材质/图像/状态/多宽度/a11y/反廉价，PASS 才交付或进入下一页）。**UX Reviewer 与 Visual Reviewer 分开**（Builder 不能自审自过），只读并给 `PASS / REWORK / BLOCK`；REWORK 按 hard failures 返工回原阶段重审，同一 Gate 最多 3 轮，仍不过则 BLOCK 上报用户，不降标准；已 PASS 且未触及契约的同一范围可引用旧结论，触及则重过受影响 Gate。详见 `ux-architecture-playbook.md` §9 与 `modern-craft-floor.md` §5 UI/Visual Gate Rubric。
14. **真实场景与国际化防漏**：除主路径理想态，必须明确角色 × 权限 × 账户状态（guest/新/试用/过期/受限/只读/管理员）、首次/回访/空工作区、身份/账户与高风险/资金流（失败/重试/回执/防重复）、错误分类与恢复、保存/草稿/离开确认/撤销/冲突/离线/部分失败；内容极值（0/1/多、超长、极大数字、缺图/迟到）；i18n（locale/日期货币/文本膨胀 30–50%/RTL/CJK，按钮/导航 320px 不换行）；隐私同意/合规。细则见 `ux-architecture-playbook.md` §6.7–6.10。
15. **Design System / Token / 组件是地基（先修地基，再谈页面）**：先审计 Source of Truth、Token 三层（Primitive → Semantic → 可选用 Component alias）、共享原语/重复实现、生成物边界、主题/密度/圆角轴与样式架构；做 Foundation Audit → 决策 **Inherit / Repair / Rebuild / Isolate & Migrate** → Foundation Contract，并过 **Gate S**（Stage 0.5；可与 Stage 1 并行，但必须在 Stage 2/整页构建前 PASS）。**不盲复脏 token，不在脏底座/平行系统上直接页面级修补**；组件只消费语义 token，页面不写裸值/不私造控件/不打 override 战争；修复走 alias/包装/弃用/截图回归渐进迁移，不手改生成物；Prompt-only 也要写清 Token/原语映射与地基决策。细则见 `design-system-and-tokens.md`。

## 任务模式与 Surface 速览

| 任务模式 | 触发 | 默认行为 |
|---|---|---|
| **Create** | 新项目/页面/模块/组件 | 先 Stage 0.5 Foundation（新项目建最小 Token/原语地基）→ UX 架构/内容/流程与 UX Contract → 视觉方向/实现 |
| **Optimize** | 已有页面但平/乱/没呼吸/像模板/不好用/某区弱，要改好 | 先 UX/IA 诊断 + 受触及范围的 Design System/Token 快审（Gate S：继承/修复/隔离决策）→ 最小充分干预（L1–L4）→ 视觉/设计点辅助 → 验证 |
| **Redesign** | 旧页面换视觉世界/重排 IA/多区域重组 | 先 UX 审计 + 保护清单（Preserve/Overhaul/Greenfield）+ Foundation Audit/决策 → UX Contract → 视觉方向/实现 |
| **Audit** | “看看哪里有问题/评审/先别改” | 只读：UX/IA/流程/内容/状态 + Design System/Token 健康（事实源/硬编码/重复组件/主题漂移）优先诊断，再视觉工艺；输出证据/根因/严重度/建议 |

| Surface | 成功标准 | 默认姿态 | 设计点辅助时机/方式 |
|---|---|---|---|
| **Persuade 说服**（Portal 官网/定价/授权/账户转化） | 用户理解价值、信任并行动 | 表达力优先、单一强焦点；表单/支付/授权状态按 Operate 纪律 | UX Contract/IA 定后，用 01–05、11–14、21–26 等增强表达 |
| **Experience 体验** | 作品/内容当主角，界面退后 | 图像/内容主导、策展节奏 | 用 05/14/20/23/25 等，不让界面表演压过内容 |
| **Operate 操作**（管理端/工作台/Utility） | 高效重复完成任务、少错可恢复 | 清晰/一致/密度与状态优先；跨域取机制、降表演（可借画廊/叙事/票券结构但压缩装饰/动效/hero） | 用 07–10、15–19、21–22、27–31 等，保持任务优先 |
| **Read 阅读** | 找到并读懂、愿意继续 | 结构/排版/导航优先、低噪音 | 用 11/19/21/26/28 等，可借门户排版气质但不套后台壳 |

> 多 Surface 项目先做 **Surface Map**，边界/混合屏/Utility/共用与不共用规则见 [`references/surface-component-playbook.md`](references/surface-component-playbook.md) §0。

## 真实工作流（按现实设计顺序，不可倒置）

### Stage 0 · Intake & Design Read

1. 读项目已有 `DESIGN.md`/`PRODUCT.md`/tokens/全局样式/组件/路由与脚本；旧项目 / Implement 先按 `ux-architecture-playbook.md` Stage A 的 **Discover 五步盘点**（约束文档 → 校验命令 → Token 源/生成物 → 共享原语 → 运行形态/特殊契约如 Shadow DOM/CSP/多主题轴/快捷键/测试选择器）；旧项目再走真实主路径（桌面+窄屏），新项目明确 brief、用户、目标、合规/性能/技术约束与成功指标（用户结果 + 业务结果 + 可测信号）。
2. 输出简短 `Design Read`：

```text
Design Read
- Surface：[Persuade / Experience / Operate / Read / Utility] — [谁，在什么场景，要完成什么]
- 现状/起点：[旧页面主要问题或新页面空白；必须保留的内容]
- 成功信号：[用户结果/业务结果/关键可测信号或事件]
- 方向与密度：[drama/restraint] · [low / medium / high density] · [preserve / evolve / replace]
- 素材槽位：real / pictures / absent
- 约束/假设：[合规/性能/技术约束；不确定时写明假设与影响]
```

3. **提问规则**：先查代码/页面/数据能查证的不问；只问会改变 IA、范围、合规或方向的高影响歧义，一次最多 1–3 个；其余写假设标注，不把用户当问卷对象。
4. 多 Surface 项目同时输出 **Surface Map**：`路由/区域 → Surface → 主要任务 → 密度/表达/动效档位 → 壳层/组件 → 共享品牌 tokens vs 本 Surface 专属规则`；并写清角色/账户状态与权限矩阵（若涉及多角色）。

### Stage 0.5 · Design System / Token / 组件地基（先审计地基，再改页面；可与 Stage 1 并行）

读 [`references/design-system-and-tokens.md`](references/design-system-and-tokens.md)：

- **步 1 · Foundation Audit**：按 §3 盘点 Source of Truth、Token 源/生成物/生成命令、Token 类别/三层/健康（裸值/任意值/冲突/缺失/对比度/主题硬编码）、共享原语与重复实现、CSS/样式架构（`!important`/override 战争/私造控件/dead CSS）、主题/密度/圆角/跨端轴；记录证据/根因/影响/置信度，并归类系统状态（Healthy / Local drift / Dirty token system / Parallel systems / No system）。
- **步 2 · Foundation Decision**：在 **Inherit / Repair / Rebuild / Isolate & Migrate** 中选一个；写清范围、保护项（公共组件 API/路由/表单字段/analytics/测试选择器/已有 a11y）、旧→新映射/alias/弃用期/回滚、风险与需用户批准项。**不盲复脏 token、不在脏底座/平行系统上直接页面级修补**；用户不允许修底座时 Gate S 走 `BLOCK` 给出“先修底座 / 隔离迁移 / 缩小范围只做诊断”的选项与代价。
- **步 3 · Foundation Contract**：输出 Token/原语映射表（语义角色 → 项目 token/类名/原语 → 消费位置 → 主题/状态/例外）、Guardrails（lint/stylelint/构建测试/截图回归/未验证项）、切片迁移与退出条件（模板见 `design-system-and-tokens.md` §9 与 `optimization-playbook.md` §7.4）。
- **Gate S · Design System Foundation Gate（必须 PASS 才进入 Stage 2/整页构建；与 Stage 1 可并行）**：独立 Design System Reviewer 按 `ux-architecture-playbook.md` §9.2 与 `design-system-and-tokens.md` §10 审查 Foundation Audit/Decision/Contract；REWORK 回 Stage 0.5 重审；BLOCK 上报用户；**Prompt-only 同样过 Gate S（审提示词内 Token/原语映射/地基决策/护栏，标注未渲染）**；**不要跳过 Stage 0.5 直接在旧系统上改页面/视觉**。

### Stage 1 · UX 架构 / IA / 任务流优先（必须先过这一关）

读 [`references/ux-architecture-playbook.md`](references/ux-architecture-playbook.md)（多 Surface 加 `surface-component-playbook.md` §0；真实场景防漏 §6.7–6.10）：

- **旧项目**：先做 **UX 诊断**——用户任务能否完成、入口/导航/页面层级是否清楚、内容是否重复/术语/开发信息外露、页面组织是否合适、任务流步骤/返回/取消/保存、loading/empty/error/success/disabled/read-only、表单校验与错误恢复、键盘/移动约束；记录证据→根因→影响→建议→级别。然后按 [`optimization-playbook.md`](references/optimization-playbook.md) 八维审查（UX 维度优先于视觉维度）并定 L1–L4；Audit 模式到此可交付只读报告。
- **新项目**：定义用户 Job、成功指标、内容/功能盘点与优先级、**内容模型与极值**（0/1/多、超长、缺图/迟到）、**角色 × 任务 × 权限/账户状态矩阵**、IA/导航/页面/路由层级、**页面组织方式**（单页分区/分步/Tabs/分页/侧边导航/抽屉弹窗/独立页面多级导航——不默认长滚，也不机械分页）、**同一功能的交互形式选择**（读 `ux-architecture-playbook.md` §6.5：如 inline edit/drawer/modal、表格/卡片/画板、分步/单页、即时筛选/下拉、对比滑块/并排等；按用户/频率/风险/信息形态/设备/Surface 选择现代合理形式，避免传统廉价默认，同时保留必要的熟悉约定）、主任务流步骤与结果送达、错误分类/保存恢复、文案/素材清单、i18n/响应式/a11y/性能预算/信任合规约束。
- **输出 UX Contract**（模板和细则见 `ux-architecture-playbook.md` §7）：目标用户/Job/成功指标、**Focus Contract（唯一主焦点对象/唯一主行动/支持信息 ≤2–3/延后或渐进披露/预期 3 秒首看→下一步）**、角色/账户与权限矩阵、内容与素材（real/pictures/absent + 内容极值）、IA/导航/页面清单/公开页 SEO、页面组织方式与理由、**核心功能交互形式表（功能→选定形式→备选/理由→状态/键盘/移动要求）**、关键任务流（含身份/账户/高风险/资金流适用时）、全部状态/错误分类/保存撤销/离线、i18n/200% 缩放/键盘读屏/性能预算/隐私同意/反暗黑模式、验收与度量、必须保留与明确不做。
- **UX 聚焦规则**：拒绝把信息/功能/操作平铺成等权一堵墙；每页只一个主 Job/第一眼主焦点/主行动，次要 ≤2–3 且退让或渐进披露；用 3 秒/眯眼/去装饰测试自检；不合格不用加装饰补救（`ux-architecture-playbook.md` §6.6）。
- **Gate A · UX Focus Gate（必须 PASS 才进入 Stage 2）**：独立 Reviewer 只读检查 UX Contract/Focus Contract（见下方 Gate 规则与 `ux-architecture-playbook.md` §9）；REWORK 回 Stage 1 重做后重审；BLOCK 上报用户；**不要跳过 Gate A 直接做视觉**。

### Stage 2 · 视觉方向与 Craft（Gate S + Gate A 通过后）

- **旧项目**：区分局部缺陷 vs 整体视觉老化/廉价；读 [`references/modern-craft-floor.md`](references/modern-craft-floor.md)、[`optimization-playbook.md`](references/optimization-playbook.md)。在 L1–L4 内选最小充分干预；整体气质老旧/模板化走 §4.4 整体视觉方向升级；若“结构/token 已干净但仍平庸/模板/没呼吸/没艺术感”，按 §4.3 升级 L2/L3 做构图/节奏/字体/图像/签名重构。
- **新项目 / 改版**：写 **Direction Plan**（4–6 命名色、1–2 字体角色、布局概念 + wireframe/对齐、3 条独有原则、素材清单、Motion direction：表面动效性格 + 唯一 authored moment 或明确静止、Core Points 待后续补）→ 做**两遍式反默认 / 两高度反射检查 / Mirror test**，改掉至少一处通用项；避免 2026 AI 套路；同时确认方向能容纳内容极值/i18n 文本膨胀/200% 缩放/性能预算/透明无暗黑；**视觉方向必须映射到 Foundation Contract 的语义 Token/原语，不得另起平行 token/组件体系；需要新 token/组件时走 Foundation Contract 变更并说明归属/迁移/例外**。
- **视觉工艺**：按 `modern-craft-floor.md` 的 Hard Floor / 视觉默认 / 文案 / 动效 / 响应式 / 可访问性（默认 WCAG 2.2 AA）/ 性能执行；多 Surface 按 Surface Map 共享品牌 DNA 但分治壳层/密度/动效；不要为了视觉重设改坏 UX Contract 或 Foundation Contract。
- **Gate B1 · Visual Direction Gate（Direction Plan 后、整页构建前）**：独立 Visual Reviewer 按 `ux-architecture-playbook.md` §9.4 与 `modern-craft-floor.md` §5 审查视觉方向是否专业、清晰、贴合产品/品牌/Surface、反默认、色彩/字体/布局/材质/动效方向可行，且容纳内容极值/i18n/性能/无障碍与透明无暗黑，并核对与 Foundation Contract/Token 架构一致；PASS 才可进入 Stage 2.5/3；REWORK 回 Stage 2 改方向后重审；**方向不过不得大建**。

### Stage 2.5 · 动效与连续性编排（Motion Plan；B1 后、整页构建前；Gate M）

读 [`references/motion-and-choreography.md`](references/motion-and-choreography.md)：

- 把 UX Contract 的**状态与空间关系清单**（视图/Tab/分区、状态变化、跨屏延续对象、高频操作）映射成 **Motion Plan**：按屏/区域写清路由与视图切换（enter/exit/方向/共享元素/持久壳层不重播）、滚动与分区编排（首屏唯一 authored moment、内容默认可见的滚动揭示、scroll-spy）、状态变化（筛选/增删/保存撤销/加载→内容/计数进度）、浮层（origin/enter/exit/焦点）、主题交叉淡化、减弱动效的等价静态构图、性能预算。
- 令牌映射：duration/easing/distance/stagger 由 Foundation Contract 按表面绑定；共享原语消费契约令牌；不得定义死令牌（定义了就要有消费者，或删除）。
- 选择实现机制：View Transitions（路由/主题/共享元素，带降级）、presence 或 `@starting-style`（退场）、FLIP（列表）、`grid-template-rows`（展开）、`animation-timeline: view()`/IntersectionObserver（滚动）；只动 transform/opacity/clip-path（+ 颜色过渡、disclosure 行高），不逐帧 scroll，不阻塞输入。
- **Gate M · Motion & Continuity Gate（Stage 2.5 出口，整页构建前必须 PASS）**：独立 Visual Reviewer（可与 B1 同一人但分开审）按 `motion-and-choreography.md` §8 检查 Motion Plan 是否覆盖屏/区域/状态/浮层/主题/减弱动效、令牌映射与降级、是否把连续性误当装饰删掉、是否与 UX 状态清单冲突；REWORK 回 Stage 2.5；Prompt-only 同样审 Motion Plan 并标注未渲染；未 PASS 不得进入整页构建（纯静态单组件可写 3 行范围声明豁免）。

### Stage 3 · 设计点辅助（先区域清单，再按需查卡）

只在 UX Contract 与视觉方向都确定后使用，用来把“发散考虑”具象化、防漏项、找参考变体；**它是“需要时查的辅助字典”，不是流程起点或每步必读**（例如：定价/对比区怎么组织、筛选发现怎么交互、画廊/表单/状态/空态怎么设计时，可主动参考）：

1. **Region Inventory（必做）**：读 [`references/content-type-routing.md`](references/content-type-routing.md)，列出页面每个区域 → Surface → 内容类型 → 用户任务 → 默认实现 → 选定机制 → 参考卡/母题 → 备注。默认实现是 `dl` / `ul` / `table` / `p` / `form` 的区域必须换成路由表机制，或标 `plain-by-intent` + 理由；Persuade / Experience 不允许未声明平铺，Operate 以可扫描可定位为先，Read 允许平铺但做好目录与层级。路由表没有的内容类型按第 5 节兜底协议合成，并补进路由表。
2. 读 [`references/core-design-points.md`](references/core-design-points.md)：过一遍 31 个母题，标“核心/支持/不适用”，选 4–8 个相关点，并为每个写具象决策——内边距/元素间距/区块留白、相邻区块如何衔接/转场、字体角色/尺度、色彩/材质/图像策略、hover/按压/focus/active/loading/error/状态、滚动/拖拽手感、320/375/390 降级。L1 微调只需确认受影响项。
3. 需要具体构图/交互变体或提示词底料时，再读 [`references/design-points/overview.md`](references/design-points/overview.md) 并进入 1–2 个维度文件，读 1–3 张候选卡；每区域 1 主卡 + 最多 1 支持卡（全页通常 3–5 张）。**卡片只含纯 UX/UI 提示词与角色占位（主标题词/主视觉/数据指标/证言/列表/表单/页脚等）；按机制跨领域复用，把所有角色占位映射为目标项目真实内容/文案/语义色，不照搬任何来源品牌/行业/示例数据。**
4. 内容量不足（4 列需 ≥4 真实条目、3 档需 3 真实方案）、动效预算冲突、与现有品牌/系统冲突、或会改坏 UX Contract 时，不采用该点或降级适配；没有合适卡时按 `content-type-routing.md` §5 兜底协议合成（结构锚点 + 交互模型 + 可验证信息 + 母题工艺校验），不要退回默认 HTML 平铺。
5. **冲突处理**：设计点 ≤ UX Contract / 产品事实 / 目标系统 / 已通过的方向；设计点只在 Gate B1 通过的方向内细化，若为了某个效果要改 IA/流程/视觉方向/隐藏关键信息/编造内容 → 放弃该效果或回 Stage 2 重审 B1。
6. **Gate B2 · Visual Craft & Render Gate**：**Implement** 完成 Stage 2/3 的视觉方案或实现后，必须交给独立 Visual Reviewer 按 Gate B2（真实渲染 + `modern-craft-floor.md` §5 UI/Visual Gate Rubric）审查，并抽查 Region Inventory 覆盖率与 `plain-by-intent` 声明；**Prompt-only** 走 **Gate B2-P 规格评审**（审提示词包/规格/验收清单的 Focus、方向、状态/真实场景、a11y/性能/透明与可执行性，结论标注“PASS (spec) · 未渲染”，执行后仍须真实渲染 B2）；通过才可进入 Stage 4 交付或下一页；REWORK 按 hard failures 返回 Stage 2/3 或实现后重做并重审。

### Reviewer Gate 规则（Gate S / A / B1 / M / B2，防脏底座、防平铺、防发散、防廉价视觉、防静态硬切）

> 由独立 Reviewer（fresh-context subagent / 新会话 / 明确只读评审模式）执行；**UX Reviewer（Gate A）、Design System Reviewer（Gate S）与 Visual Reviewer（Gate B1/M/B2）分开**；Builder 不能自审自过；Reviewer 每项须给证据并主动尝试至少 1 个失败场景（空/长/错/慢/权限/键盘/窄屏/暗黑模式；Gate S 加“新增裸值/主题切换/组件 fork/全局 token 改动”；Gate M/B2 加“路由/视图/浮层/主题/列表变化是否硬切、exit 是否存在、reduced-motion 是否内容完整”），不得只写“整体不错”；输出模板见 `ux-architecture-playbook.md` §9.6。已 PASS 且未触及契约的同一范围可引用旧结论，触及 IA/流程/交互形式/视觉方向/系统/Token/组件原语/动效编排则重过受影响 Gate；范围可缩放但硬标准不降。**模式 × Gate 矩阵**：Create/Redesign 必过 **Gate S → A → B1 → M → B2**（Prompt-only 用 B2-P 规格评审）；Optimize 仅 L1 且不改 IA/流程/交互形式/视觉方向/动效时仍须做受触及范围的 Foundation 快审（健康可引用既有依据；脏 token/重复组件先修或隔离，不得带病修补），触及结构/方向/地基/动效编排必须重过；Audit 只读用同一套 Gate 标准诊断、不进入返工/不改文件/不宣称成品 PASS；单组件走组件级压缩检查 + Token/原语复用检查。详见 `ux-architecture-playbook.md` §9.1.1。

- **Gate S · Design System Foundation Gate（Stage 0.5 出口 → Stage 2/整页构建前必须 PASS；可与 Stage 1 并行）**：独立 Design System Reviewer 按 `ux-architecture-playbook.md` §9.2 与 `design-system-and-tokens.md` §10 检查：Source of Truth/生成物边界、Token 三层与核心语义/状态/主题覆盖、对比度与无新增裸值/任意值、共享原语/重复组件/私造控件、样式架构（`!important`/override 战争）、Foundation Decision（Inherit/Repair/Rebuild/Isolate & Migrate）与迁移/回滚/保护项、护栏与验证计划、例外记录；**不在脏底座/平行系统上直接页面补丁**；结论 `PASS / REWORK / BLOCK`（REWORK 回 Stage 0.5；需用户决策或 3 轮不过 BLOCK）；Prompt-only 同样过 Gate S（审 Foundation Contract/映射/护栏是否写进提示词，标注未渲染）。
- **Gate A · UX Focus Gate（Stage 1 出口 → 决定能否进入视觉）**：检查核心聚焦（3 秒首看主焦点、唯一主行动、无等权平铺/竞争 CTA）、内容真实/文案/透明与无暗黑模式、IA/导航/角色×权限×账户状态、页面组织、交互形式、主任务流/状态/错误分类/保存恢复/身份与高风险流、内容极值/i18n/慢网离线、键盘/移动/a11y（WCAG 2.2 AA）/性能预算、成功指标与保护项。结论 `PASS / REWORK / BLOCK`；REWORK 列出 hard failures + 证据 + 具体修正 + 返工范围，回 Stage 1 重审；通过才进 Stage 2（且必须同时有 Gate S PASS）。
- **Gate B1 · Visual Direction Gate（Stage 2 Direction Plan 后 → 能否开始整页构建）**：检查视觉方向/艺术指导是否贴合产品/受众/品牌/Surface、非行业默认；两遍式反默认/两高度/Mirror test；色彩体系（角色/单 accent/对比/多主题）、字体系统（角色/尺度/行长/中英）、布局概念/焦点/签名/移动降级、材质/图像/动效方向（表面动效性格 + authored moment 计划）；并确认能容纳内容极值/i18n 文本膨胀/200% 缩放/320px reflow/性能预算/无障碍与透明无暗黑；Surface 边界与可行性；**与 Foundation Contract/Token 架构/原语映射一致（不另起平行 token/组件体系）**。REWORK 回 Stage 2 改方向后重审；通过才可进入 Stage 2.5/3。
- **Gate M · Motion & Continuity Gate（Stage 2.5 Motion Plan 后 → 整页构建前）**：按 `motion-and-choreography.md` §8 检查 Motion Plan：三类职责分清（反馈/连续性/编排）；路由、视图/Tab、浮层、列表、展开、主题、滚动分区都有方案且不得硬切；退场存在且短于入场；共享元素/持久壳层策略；减弱动效等价静态构图；令牌映射到 Foundation Contract 且无死令牌；性能与降级；与 UX 状态清单一致、没有把连续性当装饰删掉。REWORK 回 Stage 2.5；纯静态单组件可 3 行范围声明豁免；Prompt-only 同样审并标注未渲染。
- **Gate B2 · Visual Craft & Render Gate（Stage 2/3 后 → 交付或进入下一页面之前）**：**Implement** 按真实渲染 + `modern-craft-floor.md` §5 审查：第一眼主焦点/主 CTA 唯一且首屏可见、3 秒/眯眼/去装饰测试、方向落实、实际色彩角色/单 accent/对比/多主题/色觉、字体尺度/行长/换行/中英/孤字/国际化膨胀、间距体系/视觉重量/区块衔接/模块比例/布局家族、材质/描边阴影圆角/图像/图标/光学细节、交互状态/hover/focus/loading/error/空态/部分失败/离线/保存撤销/**动效连续性（路由/视图/浮层/列表/展开/主题/滚动/退场/减弱动效，见 `motion-and-choreography.md` §8）**、320/375/390/768/1440 无溢出/遮挡/层级塌陷、内容极值、WCAG 2.2 AA（键盘/focus 不被遮挡/读屏/对比/200% 缩放/320px reflow/触控/拖拽替代）、性能/加载（LCP/INP/CLS、无布局跳动/破图/console 错误）、无暗黑模式、与 UX Contract 及保留项一致；**并抽查 Token/语义变量消费、无新增裸值/私造组件/override 战争、主题/密度/圆角轴一致、动效令牌无死令牌**。**Prompt-only** 走 Gate B2-P：审提示词/规格是否自洽可执行、Focus/方向/真实场景/状态/WCAG/性能/透明无暗黑/Foundation Token 映射/Motion Plan/验收清单齐全，必须标注“PASS (spec) · 未渲染”，不得冒充真实渲染认证。REWORK 回 Stage 2/3 或实现后重审；通过才可交付/推进下一页。
- **循环与多页**：同一 Gate 最多 3 轮（R1 初检 → R2 返工复审 → R3 最终复审）；第 3 轮仍非 PASS 则 `BLOCK` 上报用户（未解决硬伤 + 可选方向/代价）；不静默降标准。多页项目维护状态表（Gate S 一次 + 逐页 Gate A / Gate B1 / Gate M / Gate B2 或 B2-P / 轮次 / 备注），**当前页 Gate B2 或 B2-P 通过才做下一页**；共性系统问题先修系统再批量复审。

### Stage 4 · 交付

- **Prompt-only**：按下方模板组装；把设计点角色占位/语义色映射成目标项目真实内容与设计 token；提示词保留 UX Contract 摘要（任务/IA/页面组织/状态/内容/真实场景）+ **Design System Foundation Contract（继承/修复/重建/隔离决策、Token/原语映射、护栏/例外）** + 视觉方向/工艺 +（可选）选用的 4–8 核心点具象决策 + **执行后验收清单（Gate B2 真实渲染检查项）**；明确标注“**未实际渲染验证**”，不得声称已验证；不改代码、不贴大段实现代码。
- **Implement**：在目标项目现有栈内实现；先落 **Foundation**（Token 语义层/原语/映射，按继承/修复/隔离方案，不另起平行系统）→ 再保证 UX Contract 的任务流/IA/导航/状态/内容 → 再落视觉 → 再按 Motion Plan 落动效与连续性（令牌 → 机制 → 页面编排，不把动效留到最后随手补）；先映射既有设计令牌/组件，不引入不必要重依赖；改版/优化保留范围外内容与保护项；完成真实渲染 Gate B2 后交付。

### Stage 5 · 验证与汇报（先地基/UX 后视觉 + Reviewer Gate 证据）

1. **地基/UX 验证**：先确认 **Gate S** 的 Foundation 护栏落实（Token 消费者无新增裸值/私建层、共享原语/组件未 fork、主题/密度/圆角轴与回归计划、同源清扫/例外记录）；再过 Gate A（UX Focus Gate）：走主任务流（找得到关键内容/操作？步骤合理？入口/返回/取消/撤销/错误恢复？状态完整？文案真实清楚？键盘/移动可用？）并确认 Focus Contract/UX Contract 逐项通过；抽查角色/权限、空工作区、内容极值、i18n、错误/离线/保存恢复、价格/同意/无暗黑模式。
2. **视觉/工艺/动效验证**：先过 Gate B1（Visual Direction Gate）确认方向/色彩/字体/布局/材质/动效方向专业可行且与 Foundation Contract 一致；再过 **Gate M** 确认 Motion Plan 覆盖反馈/连续性/编排与降级；**Implement** 完成后按 `modern-craft-floor.md` §4 Gate 0 Promise kept → Gate 1 真渲染（无 console/404/破图）→ Gate 2 320/375/390/768/1440 + 键盘/读屏/200% 缩放/320px reflow/reduced-motion/内容极值/慢网离线 → Gate 2.5 核心聚焦测试 → Gate 3 反廉价与诚实 30 秒自检（含透明/无暗黑）→ **Gate 4 = Gate B2 独立 Visual Reviewer Gate（按 §5 UI/Visual Gate Rubric，含 §5.9 性能与 `motion-and-choreography.md` §8 连续性实测，PASS/REWORK/BLOCK）**；**Prompt-only** 跳过真实渲染，走 **Gate B2-P 规格评审**（审提示词/规格/验收清单，标注“PASS (spec) · 未渲染”并附执行后验收清单）；先看真实渲染，不把自评清单当质量证明。
3. **Audit** 只读；**Optimize/Create/Redesign Prompt-only** 交付含 Design Read/Surface Map（如适用）、**Foundation Audit/Contract 与 Gate S 结论**、UX Contract/诊断（含成功指标/角色/信任/真实场景）、视觉方向与选型说明（含反默认、设计点只作辅助的说明）、**Motion Plan 与 Gate M 结论**、**Gate S/A/B1/M/B2（或 B2-P）Reviewer 结论、证据与返工轮次 + 未渲染声明（Prompt-only）**、提示词、替换/降级提醒与执行后验收清单；**Implement** 附改动摘要、多宽度/交互/减弱动态/可访问性/性能/内容极值/Token 消费与多主题验证结果、动效连续性实测结果与未验证项。

## 提示词模板

### 1. UX 架构/IA 先行（新项目或改版前置，不写代码）

```text
请先不要写代码/不要定视觉风格。为「{{target}}」输出 UX Contract：

【背景】产品/页面目标、目标用户与场景、Surface 类型（多 Surface 给映射）、现有品牌/技术/约束、必须保留项。
【请输出】
1. 用户核心 Job、成功指标/可测信号（用户结果+业务结果+事件/埋点；旧项目保留既有埋点）、核心聚焦 Focus Contract（唯一第一眼主焦点对象/唯一主行动/支持信息 ≤2–3/延后或渐进披露；预期 3 秒首看→下一步）、主任务/次任务、成功标准。
2. 内容/功能盘点与优先级：必须有/次要/可折叠或删；真实素材 real/pictures/absent；内容模型与极值（0/1/多、超长、极大数字、缺图/迟到/部分失败）；主信息、硬事实、信任与合规内容（价格/费用/续费/取消/隐私同意/条款）。
3. 角色 × 任务 × 权限/账户状态矩阵（guest/新/活跃/试用/过期/受限/只读/管理员等）、无权限页面与提示；公开页 SEO/分享基线（适用时）。
4. IA 与导航：页面/路由/视图清单与层级、分组命名、全局/局部/上下文导航、入口/返回/搜索/深链/skip-link（旧项目含 SEO/路由保护）。
5. 页面组织方式与理由：单页分区/分步/Tabs/分页/侧边导航/抽屉弹窗/独立页面多级导航；不要默认长滚或机械分页。
6. 核心功能交互形式表：每个关键功能/区域选了哪种交互形式（如 inline edit/drawer/modal、tabs/steps、表格/卡片/画板、即时筛选/下拉、对比/并排…）、备选方案与不选原因、传统廉价默认如何避免、哪些熟悉约定保留、状态/键盘/移动要求。
7. 关键任务流：入口→步骤→反馈→结果→结果送达（确认/邮件/通知/审计）→后续/返回/取消/撤销；身份/账户流与高风险/资金/提交流（适用时：失败/重试/回执/防重复/取消退款）；首次/回访/跨触点；决策点与失败点。
8. 状态、错误与恢复：loading/empty/error/success/disabled/permission/read-only/partial/offline/stale；错误分类与恢复；保存/草稿/离开确认/撤销/冲突/防重复提交；表单校验/错误摘要/autocomplete/允许粘贴/错误恢复。
9. 真实场景与预算：内容极值、i18n（locale/日期货币/文本膨胀 30–50%/RTL/CJK）、慢网/离线、200% 缩放/320px reflow、键盘/读屏/focus 不被遮挡/reduced-motion（WCAG 2.2 AA 基线）、性能预算（LCP/INP/CLS 或项目值）、隐私同意/反暗黑模式。
10. 主任务验收步骤与通过标准；必须保留项与明确不做（非目标）；关键假设/风险。
最后只列出 2–3 个真正阻塞的待确认 UX 决策点（如有），未确认前不要进入视觉设计。
```

### 2. 单区域完整版（UX 与视觉方向已定后）

```text
请为「{{target}}」设计「{{区域角色}}」区域（Foundation Contract + UX Contract 已确认）。

【UX 目标与真实内容】该区域承担的用户任务/信息层级/主行动；交互形式选择（若尚未定）；真实文案与素材，不保留来源案例内容。
【地基与 Token/原语】按 Foundation Contract 使用语义 Token 与共享原语（列出映射）；不新建平行 token/组件、不写裸值/任意值/override；需要新增走 Foundation 变更并说明归属/例外。
【核心体验】{{一句话机制 + 用户获得什么}}
【构图与层次】{{布局比例、主次关系、留白、容器克制、单一视觉焦点}}
【具象设计点（辅助）】{{选用的核心点 + 内边距/间距/区块衔接/hover/focus/移动降级；不要只写“高级、呼吸感”}}
【交互与动态手感】{{触发方式、反馈、节奏、暂停与降级}}
【响应式与可访问性】窄屏单/双列、键盘/触摸、可暂停、reduced-motion 清晰静态、无横向溢出/遮挡。
【必须避免】{{避坑红线 + 目标业务退化风险}}
【复用边界】只复用 UX/UI 结构、节奏与交互手感；使用目标项目技术栈/设计令牌/品牌色/字体/真实素材；把角色占位（标题词/主视觉/数据指标/证言/列表/表单等）与语义色全部替换为目标内容，不保留来源品牌/行业文案/虚构数据。
```

### 3. 旧项目优化提示词（先 UX/IA，后视觉；不整页重做）

```text
请优化「{{target}}」的「{{页面或区域}}」，不要重做整站/整页。

【现状与问题】{{先列 UX/IA/流程/内容/状态问题及证据；再列视觉/工艺问题；并简述 Design System/Token 现状：source of truth、裸值/重复组件/主题硬编码/脏 token；例如：导航入口不清、列表筛选无结果反馈、首屏主次不明}}
【必须保留】{{品牌色/字体/范围外区块/功能/路由/SEO/analytics/真实文案与素材/已有 a11y/公共组件 API/测试选择器}}
【Design System 地基（先做）】先按 design-system-and-tokens.md 做受触及范围的 Foundation Audit + 决策（Inherit / Repair / Rebuild / Isolate & Migrate）并过 Gate S：不在脏 token/平行系统上直接页面补丁；写清 Token/原语映射、旧→新 alias/迁移/回滚与保护项；需要修改共享 token/原语先说明影响与批准项。
【UX 修正与干预级别】{{L1 打磨 / L2 区域重构 / L3 页面重排 / L4 改版}}：先解决哪些任务/IA/页面组织/状态问题（引用 UX Contract 或诊断结论）；若交互形式老旧/不合理，先按 ux-architecture-playbook §6.5 选合适交互形式（不要传统廉价默认，也不为现代牺牲效率），再定视觉方向/构图/节奏。
【设计点（辅助，可选）】{{只在 UX 与视觉方向确定后借用某个点/卡的具体机制；不得为效果改变 IA/流程/内容；没有就按原则原创}}
【约束】只改范围内内容；沿用 Foundation Contract 的语义 token/原语与目标栈；不复制参考站品牌/行业文案/演示代码；不编造数字/引述/Logo；价格/费用/续费/取消/同意透明，无暗黑模式；320/375/390/768 可用；内容极值/i18n 文本膨胀不破版；键盘/触摸/读屏/focus 不被遮挡/200% 缩放/reduced-motion（WCAG 2.2 AA）；性能预算 LCP/INP/CLS 不破；避免 2026 AI 套路。
【交付】先给地基决策/Token 映射与 UX 修正摘要 → 改动说明（对应根因）→ 实现/提示词与验证；无法验证请注明。
```

### 4. 整页组合/新建提示词（UX Contract → 视觉方向 → 设计点辅助）

```text
请为「{{target}}」设计/实现完整页面，严格按顺序：先设计系统/Token 地基 → UX 架构/IA/任务流与状态 → 再视觉方向/工艺 → 最后按需用设计点辅助表达。

【Design System Foundation Contract】（粘贴/引用已确认：继承/修复/重建/隔离决策、Token 三层/语义角色、Token/原语映射、生成物边界、护栏/迁移/例外）
【UX Contract】（粘贴/引用已确认：Job、内容清单、IA/导航、页面组织、核心功能交互形式表、主任务流、状态与边界、保护/不做）
【视觉方向】Direction Plan（4–6 命名色、字体角色、布局概念/wireframe、3 条独有原则、素材清单、Motion）；做第二遍反默认/两高度检查并改掉通用项；映射到 Foundation 语义 token/原语，不另起平行体系。
【设计点辅助（可选）】从 31 核心点选 4–8 个相关点写具象决策（间距、区块衔接、hover/focus/状态、移动降级）；需要变体再引 187 卡；不改变 UX Contract/Foundation Contract，不搬来源品牌/行业/示例数据。
【全局约束】
- 共享品牌色/字体尺度/间距体系/视觉语言；组件只消费语义 token/共享原语，不写裸值/任意值/不私造控件/不 override 战争；区域间用留白/细线/背景明暗自然过渡；禁止拼贴感。
- 内容与素材全部真实或明确占位；不编造数字/引述/评价/Logo/假截图；文案先于版式，CTA=动词+对象且同意图同名；价格/费用/续费/取消/同意透明，无暗黑模式。
- 每视口 1 焦点；全页最多 1 个常驻自动循环；若首屏强动态，中段保持静态克制；遵守频率门/语境时长/reduced-motion。
- 桌面与 320/375/390/768 完整适配；键盘/触摸；hero 标题+一句话+主动作首屏可见；eyebrow 默认 0/最多每 3 段 1 个；布局家族有变化。
- 真实场景不缺失：角色/权限/空状态/错误分类/保存撤销/内容极值/i18n 文本膨胀/200% 缩放/读屏/focus 不被遮挡（WCAG 2.2 AA）；性能预算 LCP/INP/CLS 不破；慢网/图片失败有降级。
- 仅复用 UX/UI 构图/层级/节奏/交互手感；在现有技术栈原生实现，不绑定框架/组件库。
```

### 5. 方向计划前置提示词（Stage 2，Gate S + Gate A 通过后再做）

```text
请先不要写代码。Foundation Contract 与 UX Contract 已确认，现在为「{{target}}」输出 Direction Plan 并做反默认审查：
1. Palette：4–6 命名色及角色（底/面/主文字/次文字/强调/状态），说明来源（材质/场景/品牌），映射到 Foundation 语义 token（不另起平行 token）。
2. Type：1–2 字体族及角色、字号尺度、正文行长，映射到 typography token/原语。
3. Layout concept：一句话布局概念 + ASCII wireframe 或对齐说明（含手机降级）；明确第一眼主焦点如何落在主焦点对象/主行动。
4. Principles：3 条让页面只属于当前产品/主题的原则（不要空话）。
5. Material：real / pictures / absent。
6. Motion direction：表面动效性格（Operate 快/准/有方向；Persuade 编辑式/分段/滚动驱动；Read 仅反馈与进度；Utility 即时）+ 唯一 authored moment 或明确静止；映射到 Foundation motion token（duration/easing/distance/stagger/spring）；**结构连续性（路由/视图/浮层/主题/列表/展开）是底线，不计入 authored moment 预算**，细则在 Stage 2.5 写 Motion Plan。
7. 核心设计点具象化（辅助）：从 core-design-points.md 选 4–8 个母题，写清间距/区域衔接/hover/状态/移动降级；其余标不适用。
8. 抗默认审查：凭行业/行业+常见反例能否猜到？同类产品会不会给同样答案？写出你改掉的一处默认与原因。
9. 真实场景可行性：内容极值/0-1-多条目/缺图/文本膨胀 30–50%/200% 缩放与 320px reflow 在方向中是否成立；性能预算（首屏元素/字体/图像）与 WCAG 2.2 AA 是否可行。
10. 风险：最可能显廉价/模板/暗黑模式/不可访问的 2–3 个点及规避。
11. 原语/组件复用与缺口：复用哪些共享原语；需要新 variant/token/组件时说明归属、迁移、回退与例外。
```

### 6. 动效与连续性计划（Stage 2.5，Gate B1 后、整页构建前；Gate M）

```text
请先不要写代码。Foundation Contract、UX Contract 与 Direction Plan（含 Motion direction）已确认，现在为「{{target}}」输出 Motion Plan 并过 Gate M：

【UX 状态与空间关系清单】{{视图/Tab/分区、状态变化（筛选/增删/保存撤销/加载/错误）、跨屏延续对象（行→详情/触发器→浮层）、高频操作}}
【请按 motion-and-choreography.md 输出】
1. 表面与性格：所在 Surface、动效档位；本页唯一 authored moment（或明确静止）。
2. 令牌：duration/easing/distance/stagger/spring 映射到 Foundation Contract（按表面绑定，不另起平行值；无死令牌）。
3. 路由/视图切换：enter/exit/方向/共享元素（view-transition-name）/持久壳层不重播/滚动与焦点处理。
4. 区域与滚动：首屏 stagger 顺序、分区揭示（内容默认可见）、吸顶/进度/scroll-spy、锚点滚动；不 scroll-jacking。
5. 状态变化：筛选/搜索/增删/FLIP/保存撤销/加载→内容/校验/计数与进度；可打断方式。
6. 浮层：origin 锚点、enter/exit 时长（exit ≤ enter）、遮罩、焦点归还；presence/@starting-style 方案。
7. 主题/明暗：View Transition 或 scoped 颜色过渡；不硬闪、不重播入场。
8. 减弱动效：等价静态构图（内容可见、无位移/视差/自动滚动；≤120ms 淡入或即时）。
9. 性能与降级：只动 transform/opacity/clip-path（+颜色、disclosure 行高）；不逐帧 scroll；View Transitions 不支持时的 fallback。
10. 与 UX 清单对照：哪些状态变化/延续对象被覆盖；明确不做与原因。
输出后停在 Gate M 审查；通过前不要开始整页构建。
```

### 7. 审查评估门卫提示词（Reviewer Gate S / A / B1 / M / B2 Implement / B2-P Prompt-only，只读评审，不直接改）

```text
你是独立 Reviewer（门卫），不是 Builder；Design System Reviewer（Gate S）、UX Reviewer（Gate A）与 Visual Reviewer（Gate B1/M/B2/B2-P）分开，Builder 不能自审自过。只读审查以下产物，不要修改代码/方案；必须基于真实内容与证据给出裁决（Implement 的 Gate B2 必须看真实渲染；Prompt-only 的 B2-P 审提示词/规格，不得冒充渲染验证）。

【审查对象】页面/路由/范围：{{scope}}；Gate：[Design System Foundation Gate (S) / UX Focus Gate (A) / Visual Direction Gate (B1) / Motion & Continuity Gate (M) / Visual Craft & Render Gate (B2·Implement) / Prompt Spec Review Gate (B2-P·Prompt-only)]；轮次：[1/3]
【输入】{{Gate S：Foundation Audit/Decision/Contract + Token/原语映射；Gate A：UX Contract/Focus Contract；Gate B1：Direction Plan + Foundation Contract；Gate M：Motion Plan + UX 状态清单 + Direction Plan；Implement B2：真实页面/截图（320/375/390/768/1440）+ Token/组件消费证据 + Motion Plan 对照；Prompt-only：提示词包/Foundation & UX Contract/Motion Plan/验收清单/未渲染声明；相关文件路径}}
【硬标准】
- 核心聚焦：唯一主 Job、唯一第一眼主焦点对象、唯一主行动；3 秒/眯眼/去装饰测试；无等权平铺信息墙/多个竞争 CTA。
- Gate S Design System：Source of Truth/生成物边界、Token 三层与类别/状态/主题覆盖、对比度、无新增裸值/任意值/平行层、共享原语/无重复或私造组件、无 override 战争/`!important` 升级、Foundation Decision（Inherit/Repair/Rebuild/Isolate & Migrate）合理、迁移/回滚/保护项/护栏/例外记录；不在脏底座上直接页面补丁。
- Gate A UX：内容真实/文案/透明与无暗黑模式、IA/导航、角色×权限×账户状态、页面组织、交互形式表、任务流/状态/错误恢复/保存撤销、内容极值/i18n/慢网离线、键盘/移动/WCAG 2.2 AA/性能预算、成功指标与保护项。
- Gate B1 Visual Direction：视觉方向/艺术指导是否贴合产品/受众/品牌/Surface、非行业默认；反默认/两高度/Mirror test；色彩体系（角色/单 accent/对比/多主题）、字体系统（角色/尺度/行长/中英）、布局概念/焦点/签名/移动降级、材质/图像/动效方向（表面性格 + authored moment 计划）、内容极值与 i18n/200% 缩放/性能/无障碍可行性、透明无暗黑、与 Foundation Contract/Token 架构/原语映射一致、可行性/保护项。
- Gate M Motion & Continuity：Motion Plan 覆盖屏/区域/状态/浮层/主题/滚动/减弱动效；反馈/连续性/编排分清；路由/视图/Tab/浮层/列表/展开/主题不得硬切；exit 存在且短于 enter；共享元素/持久壳层；令牌映射且无死令牌；降级与性能；与 UX 状态清单一致、没有把连续性当装饰删掉。
- Gate B2 Visual Craft & Render（Implement）：按真实渲染 + modern-craft-floor.md §5（含 §5.9 性能）+ motion-and-choreography.md §8 审查焦点/方向落实/实际色彩/字体/间距节奏/视觉重量/材质图像细节/交互状态/部分失败与离线/动效连续性（路由/视图/浮层/列表/展开/主题/滚动/退场/减弱动效/无死令牌）/320-1440/多主题/WCAG 2.2 AA（键盘/读屏/focus 不被遮挡/200% 缩放/320px reflow/拖拽替代）/内容极值/i18n/性能加载/无暗黑/与 UX Contract 及 Foundation Contract 一致；抽查 Token 语义消费/无新增裸值/私造组件/override/主题轴一致。
- Gate B2-P Prompt Spec（Prompt-only）：审提示词/规格是否自洽可执行——Focus/主焦点/主动作、真实内容与占位、视觉方向/色彩/字体/布局/材质/动效是否具体、Foundation Token/原语映射与地基决策、交互形式/全部状态/真实场景/i18n/WCAG 2.2 AA/性能/透明无暗黑是否写全、验收清单是否可执行、是否绑定框架/类名/色值/演示代码、是否明确未渲染声明。
【输出格式】
- Verdict: PASS / REWORK / BLOCK（三选一；B2-P 的 PASS 必须写“PASS (spec) · 未渲染，执行后仍需真实渲染 B2”；Gate S 的 PASS 必须附 Foundation Decision 与范围）
- 3 秒首看落点（真实看到什么；Prompt-only 写提示词预期首看落点）/ 主焦点 / 主行动 / 竞争焦点或 CTA 数量 / 眯眼与去装饰后层级
- Gate S 专项摘要（S 填）：事实源/生成物、Token 三层与类别/状态/主题覆盖、对比度/裸值/任意值、原语/重复组件/私造控件、样式架构/override、Foundation Decision 与迁移/回滚/保护项、护栏/例外/未验证项
- Gate M 专项摘要（M 填）：表面动效性格/authored moment、路由与视图连续性、浮层 enter/exit 与 origin、列表/展开/删除撤销、主题交叉淡化、滚动编排与 scroll-spy、减弱动效静态构图、令牌映射与死令牌、性能降级、与 UX 状态清单对照
- UI 视觉专项摘要（B1/B2/B2-P 填，逐项给证据）：方向/反默认/签名、色彩角色/单 accent/多主题/色觉、字体角色/尺度/行长/中英/孤字/国际化、间距节奏/视觉重量/衔接/模块比例/布局家族、材质/描边阴影圆角/图像/图标/细节、状态/hover/focus/动效连续性/reduced-motion、多宽度/a11y/内容极值/i18n/性能/透明无暗黑、UX Contract/保留项一致
- Prompt-only（B2-P）：提示词/规格自洽可执行性、Foundation Contract/Token 映射、验收清单完整性、未渲染声明
- 证据与反例：每个 hard criterion 的检查证据（宽度/路径/截图/代码位置/Token 消费位置/提示词条目）+ 主动尝试的失败场景（空/长/错/慢/权限/键盘/窄屏/暗黑；Gate S 加新增裸值/主题切换/组件 fork/全局 token 改动）与结果
- Hard Failures（必须修，逐条：位置/证据 → 违反的要求 → 具体修正）
- P1/P2 建议（非阻塞）
- 返工范围与需回退阶段；不得改动保护项；若 BLOCK 列需用户决策事项与代价
- 无真实渲染证据时，Implement 的 Gate B2 不得给 PASS（最多 REWORK/HOLD 要求补证据）；Prompt-only 的 B2-P 不得称为“成品已验证”；Gate S 未 PASS 不得进入 Stage 2/整页构建；B1 未经 PASS 不得进入 Stage 2.5；Gate M 未经 PASS 不得进入整页构建。
```

### 8. Design System / Token 地基提示词（Stage 0.5，先于视觉大建/页面修补）

```text
请先不要写页面代码/不要改视觉，先做 Design System / Token 地基审计与契约：

【背景】目标项目/页面范围、技术栈/样式方案、现有设计系统/Token 源/生成物/组件库、已有校验命令、保护项与非目标。
【请按 design-system-and-tokens.md 输出】
1. Foundation Audit：事实源与生成链、Token 类别/三层/健康（裸值/任意值/冲突/缺失/对比度/主题硬编码）、共享原语/重复实现/私造控件、样式架构（!important/override/dead CSS）、主题/密度/圆角/跨端轴、现有护栏；每条发现：位置/证据 → 现象 → 根因 → 影响面 → 最小修正 → 置信度。
2. 系统状态分类：Healthy / Local drift / Dirty token system / Parallel systems / No system。
3. Foundation Decision：Inherit / Repair / Rebuild / Isolate & Migrate（选一）及理由、范围、保护项、旧→新 alias/迁移/弃用/回滚、风险与需我批准项；明确“不会在脏底座上直接打页面补丁”。
4. Token/原语映射表：语义角色 → 目标项目 token/类名/原语 → 消费位置 → 状态/主题 → 例外/备注。
5. 护栏与验证计划：lint/typecheck/build/test/token lint/截图回归/多宽度/多主题/键盘/读屏/200% 缩放/reduced-motion/未验证项。
6. 切片实施与退出条件：先护栏/基线 → Token 源 → 原语/组件统一 → 代表页面迁移 → 同源清扫/删除旧资产/文档更新；列出待确认决策点（最多 2–3 个）。
输出后停在 Gate S 审查，不要在未通过前大建。
```

> 英文请求：保持同样顺序与结构，输出自然英文。

## 参考文件（按真实流程顺序按需加载）

| 顺序/文件 | 内容 | 何时读 |
|---|---|---|
| 0 · [`references/overview.md`](references/overview.md) | **总览与阅读地图**：定位、文件地图、任务模式→阶段/门卫、优先级/冲突裁决、关键术语、维护约定 | 第一次使用或不确定读哪份时；**先读它** |
| 1 · [`references/design-system-and-tokens.md`](references/design-system-and-tokens.md) | **Design System / Token / 组件地基手册**：Source of Truth、Token 三层/类别/健康、组件/样式架构审计、Foundation Decision（Inherit/Repair/Rebuild/Isolate & Migrate）、Token 命名/映射/主题轴、动效令牌绑定、组件契约、脏底座安全迁移、护栏与验证、Foundation Contract 模板、**Gate S 清单** | **Stage 0.5 首先读**；旧项目/Implement/改 token 或组件前；大建/页面修补前 |
| 2 · [`references/ux-architecture-playbook.md`](references/ux-architecture-playbook.md) | **UX/IA 优先手册**：用户/内容、Discover 五步、IA/导航、页面组织、§6.5 交互形式、§6.6 Focus Contract、§6.7 真实场景、§6.8 性能与兼容、§6.9 透明/隐私/素材授权/反暗黑、§6.10 WCAG 2.2 AA、UX Contract（含状态与空间关系清单）、UX→视觉/动效交接、**§9 独立 Reviewer Gate（§9.1.1 模式×Gate 矩阵、§9.2 Gate S、§9.3 Gate A、§9.4 Gate B1、§9.4.1 Gate M、§9.5 Gate B2/B2-P、§9.6 模板）** | **每次 Create/Optimize/Redesign 读**；Gate S/A/B1/M/B2 以 §9 为准 |
| 3 · [`references/surface-component-playbook.md`](references/surface-component-playbook.md) | §0 Surface 路由与 Operate/Portal/Read/Experience/Utility 边界、Utility 专项（320–420px/Shadow DOM）、混合屏、Surface Map；单组件（状态/弹层焦点/几何）、Operate（角色权限/批量/保存模型/顶栏与列表几何/信息减法/禁用态降噪/壳层/手势/触感微交互参数/Token 三层与多主题）、Read、手机优先/M1–M6/移动真实细节 | 多 Surface 项目、单组件、Operate/Read、移动端实现 |
| 4 · [`references/optimization-playbook.md`](references/optimization-playbook.md) | 八维审查（先 UX 后视觉）+ §3.3 Operate/Workbench 壳层快查 8 问 + §3.4 横向防漏、根因、L1–L4、口语→动作、L1 天花板/审美上限升级、§4.4 整体视觉方向升级、改版保护、报告模板、§7.4 Design/Improve 契约、§7.5 验证矩阵、验证清单 | Optimize/Redesign/Audit 与视觉升级时 |
| 5 · [`references/modern-craft-floor.md`](references/modern-craft-floor.md) | Direction Plan/反默认、2026 AI tells、Hard Floor（含 WCAG 2.2 AA/性能/i18n/透明/素材授权）、例外协议、字体/色彩/布局/素材/文案/状态/动效默认、Gate 0–4、**§5 UI / Visual Gate Rubric（B1/M/B2：视觉方向/色彩/字体/间距/材质图像/状态动效/响应式多主题/反廉价/§5.9 性能加载）** | Gate S + Gate A 通过后定视觉/B1/M/B2 验收 |
| 5.5 · [`references/motion-and-choreography.md`](references/motion-and-choreography.md) | **动效与连续性编排手册**：反馈/连续性/编排三类职责、Motion Plan 模板、路由/视图/浮层/列表/展开/主题/滚动规则、Surface 动效语法、令牌与实现、减弱动效静态构图、slop 与反向 slop、Gate M/B2 判据 | **Stage 2.5 首先读**；Gate M 与 B2 动效验收；任何路由/视图/浮层/主题/滚动动效设计与实现 |
| 6 · [`references/core-design-points.md`](references/core-design-points.md) | **31 个辅助母题 + 跨领域复用原则 + 具象化决策卡**（选 4–8 个，防漏间距/衔接/hover/状态/移动） | UX Contract 与视觉方向确定后，按需辅助具象化 |
| 6.5 · [`references/content-type-routing.md`](references/content-type-routing.md) | **内容类型 × Surface 路由手册**：Region Inventory 模板、Surface 判定、14 类常见内容类型（规范/数据表/表单设置/状态/文档/筛选/账户/活动/分析/引导/定价/媒体/时间线/首屏）的平庸默认与合理形态、无卡兜底协议、反模式 | **Stage 3 第一步必读**；任何区域看起来“只是文字/列表/表格/表单”时 |
| 7 · [`references/design-points/overview.md`](references/design-points/overview.md) + 6 个维度文件 | 187 张领域变体/构图实例/提示词底料（六维：首屏 47 / 导航 39 / 陈列 40 / 转化 23 / 交互 12 / 叙事 26） | 需要具体构图/交互变体或提示词底料时，按需读 1–2 个维度 |

> 研究资料（非运行时）：`skills/_research/ux-ui-skills/`。设计点库是辅助参考，不是流程；不要一开始就翻卡，也不要把 31 点或 187 卡当 checklist 全做。

## 典型请求路由

| 用户说 | 流程起点 | 参考 |
|---|---|---|
| “帮我看看这个页面哪里有问题，先别改” | Audit 只读：Design System/Token 健康 + UX/IA/流程/状态，再视觉 | `design-system-and-tokens.md` → `ux-architecture-playbook.md` → `optimization-playbook.md` |
| **“项目 token 很乱/硬编码/组件重复/主题切换一团糟/设计系统不统一，怕越修越乱”** | **Stage 0.5 Design System / Token Foundation + Gate S**（先审计/决策/契约，再 UX/视觉/实现） | `design-system-and-tokens.md`（Foundation Audit/Decision/Contract/Gate S）；`ux-architecture-playbook.md` §9.1.1/§9.2；模板 8 |
| **“页面/站点看起来很静态、屏与屏之间硬切、浮层没有退场、滚动没有编排、动效像没做”** | **Stage 2.5 Motion Plan + Gate M → Gate B2 连续性实测**（先补 UX 状态/空间清单，再补令牌/机制/编排） | `motion-and-choreography.md`（三类职责/Motion Plan/连续性规则/Gate M）；`modern-craft-floor.md` §3.7/§5.6；模板 6；`design-system-and-tokens.md` §5.2 |
| “首页很平/像模板/没呼吸感，帮我优化” | Optimize：Foundation 快审 → UX/IA 诊断 → L1–L4 → 视觉方向/设计点辅助 | `design-system-and-tokens.md` → `ux-architecture-playbook.md` → `optimization-playbook.md` → 需要时 `core-design-points.md`/187 卡 |
| “太素/太吵/太乱/字不高级” | Optimize（Bolder/Quieter/Distill/Typeset…） | `optimization-playbook.md` §4.1–4.2 |
| “已经清过边框/token，但整体还是平庸/像模板/没艺术气息” | L2/L3 审美上限升级（先确认 UX 无大问题） | `optimization-playbook.md` §4.3 → Direction Plan → `core-design-points.md`/187 卡（辅助） |
| “整体像传统/老旧 UI，想整体重设视觉方向/气质” | L3/L4 整体视觉方向升级（先 UX Contract + 保护清单） | `optimization-playbook.md` §4.4 → Direction Plan → 工艺/设计点 |
| “信息架构/导航/流程很乱，页面组织不合理” | **Stage 1 UX/IA 先行**（不是先改视觉） | `ux-architecture-playbook.md`（页面组织/IA/任务流/UX Contract） |
| “同样功能，交互形式太传统/想要更现代合理的做法” | UX 阶段先选交互形式，再视觉 | `ux-architecture-playbook.md` §6.5（交互形式表/传统廉价 vs 现代合理/保留熟悉约定）；设计点仅作辅助参考 |
| “页面容易平铺/不聚焦核心/自由发挥发散，想要门卫审查返工” | 每页过 Focus Contract + Gate S（地基）→ Gate A（UX Focus）→ Gate B1（Visual Direction）→ Gate B2（Visual Craft & Render） | `ux-architecture-playbook.md` §6.6/§9；`design-system-and-tokens.md`；`modern-craft-floor.md` §5；Builder 不能自审自过，PASS 才进下一阶段/下一页，REWORK 回原阶段，最多 3 轮后 BLOCK |
| “UX 做完了，想审视觉方向/配色/字体/间距/工艺是否专业” | Gate B1 Visual Direction Gate（方案）→ Gate B2 Visual Craft & Render Gate（真实渲染） | `ux-architecture-playbook.md` §9.4–9.5；`modern-craft-floor.md` §5 UI / Visual Gate Rubric；独立 Visual Reviewer，Builder 不自审 |
| “多角色/权限、多语言、内容很长/很多/缺失、200% 缩放、性能、隐私/暗黑模式怎么防漏” | Stage 1 写进 UX Contract，Gate A/B1/M/B2 检查真实场景 | `ux-architecture-playbook.md` §6.7–6.10/§9；`modern-craft-floor.md` Hard Floor/§5.7–5.9；`optimization-playbook.md` §3.4 |
| “同一个产品有管理端+官网/门户/定价/授权，边界怎么定” | Surface Map + 分 Surface 设计 | `surface-component-playbook.md` §0 |
| “别的行业看到个好设计点，能用到这吗” | 跨领域按机制复用（UX 定后） | `core-design-points.md` 跨领域复用原则 → 187 变体 |
| **“规范/设置/空状态/数据表这些区域很普通，像说明书或两列定义列表”** | **Stage 3 Region Inventory + 内容类型路由** | `content-type-routing.md`（Region Inventory / 路由表 / 无卡兜底）→ `core-design-points.md` 母题 31 → 187 卡按机制借用 |
| “单独做/改按钮、输入框、卡片、弹窗” | Component scope（先查共享原语/Token/8 状态，UX 语义先于皮肤） | `surface-component-playbook.md` §1 + `design-system-and-tokens.md` §6（组件契约/禁私造） |
| “优化后台/数据页/文档页” | Operate/Read 流程 + Foundation/Token 健康 | `surface-component-playbook.md` §2/§3 + `design-system-and-tokens.md` + UX/IA |
| “只给提示词/从 0 做新页面/改版” | Foundation Contract → UX Contract → Direction Plan → Motion Plan → 设计点辅助 → 提示词/实现 | 上方模板 8 → 1 → 5 → 6 → 模板 4 |

## 常见误用（必须避免）

- **先用设计点/视觉模式反推页面**：跳过用户任务/IA/页面组织/任务流，直接翻 31 点/187 卡挑效果；或为了一个设计效果改坏 IA/流程（设计点只能辅助）。
- **把设计点按行业锁死**：因旧示例行业/品牌不同拒绝复用；或照搬任何来源品牌/行业文案/视觉皮肤。现在 187 卡为纯 UX/UI 提示词与角色占位：按机制跨域复用，把角色占位映射为目标业务，颜色/材质映射为目标设计系统，不照搬表皮。
- **只修皮不修结构**：旧页面 IA/导航/流程/状态有问题，却先换配色/圆角/阴影/加装饰；或反过来整体方向老旧却只局部修补。
- **在脏地基上硬修页面 / 新建平行系统**：不查 Source of Truth/Token 健康就直接改页面；页面自建 token/按钮/弹窗/覆盖样式；写裸 hex/任意 Tailwind 值/`!important` 战争；手改生成物；盲改全局 token 值不做多页/多主题回归；把“用了 Tailwind/UI 库默认样式”当设计系统；宣称规范但没有映射表/组件清单/验证证据。
- **Clean ≠ Premium**：清完边框/token 就以为高级；仍平庸时继续微调 token/圆角，而不升级构图/节奏/字体/图像/签名。
- **多 Surface 混装**：不画 Surface Map；把营销 hero 搬进后台，或把后台表格壳压到官网/门户；全站强行统一密度/壳层。
- **默认 HTML 平铺当设计**：规范、设置、状态、数据表、活动流这类常见内容直接写成两列 `dl`、普通 `ul`、三线 `table`、纯 `form`，不做 Region Inventory、不标 `plain-by-intent`、也不查 `content-type-routing.md`；语义正确不等于形态成立。
- **设计点当模板堆满**：31 点全做/187 卡全贴；一页堆多个动态首屏/跑马灯/scroll-jacking。
- **编造内容/假截图**：编数字/引述/评价/Logo/假浏览器框/假产品图；或没有真实产品素材却硬做产品页。
- **忽略状态/移动/无障碍**：只有理想成功态；hover-only；忽略 320/375/390、键盘、focus、200% 缩放、读屏、reduced-motion、拖拽替代、focus 被 sticky/footer 遮挡。
- **只做理想态/单角色/短英文**：漏角色×权限×账户状态、首次/回访/空工作区、错误分类/恢复、保存/草稿/离开确认/撤销/冲突/离线/防重复提交、内容极值、i18n 文本膨胀、慢网/离线；用编造数据或暗黑模式（假倒计时/默认勾选/隐藏费用/隐藏取消/confirm-shaming）伪造转化；伪造无障碍/合规声明。
- **页面平铺等权信息/不聚焦核心**：把内容/字段/功能/卡片做成一样重的一堵墙，多个竞争主 CTA，没有第一眼主焦点；靠加装饰而不是重排主次；或为了设计点牺牲核心聚焦。
- **跳过 Reviewer Gate / 自审自过**：Builder 自己宣布 PASS；Gate S 不过就做视觉/大建；Gate A 不过就做视觉；Gate B1 方向不过就大建；Gate B2 不过仍交付/继续下一页；UX 通过就当视觉自动通过（UX/Design System/Visual Reviewer 必须分开）；REWORK 不返工；循环不设上限/不升级 BLOCK；Gate B2 没看真实渲染就给 PASS；Reviewer 只写“整体不错”不放证据、不找反例，或把 hard failure 降级为建议放水。
- **把克制误解为静止 / 只做入场不做退场**：路由/视图/Tab/浮层/主题/列表/展开全部硬切，或用 `* { transition: none !important }` 掩盖过渡问题；条件渲染直接替换；滚动揭示导致内容初始不可见；`prefers-reduced-motion` 下白屏；定义了动效令牌却无消费者（死令牌）；把“一页一个 authored moment”误用于删掉结构连续性。连续性不是装饰，见 `motion-and-choreography.md`。
- **未实际渲染就说已验证**，或把自检清单通过当质量证明；Audit 擅自改文件。

## 交付前自查（UX 优先）

- [ ] 已判断任务模式（Create/Optimize/Redesign/Audit）与输出模式（Prompt-only/Implement）；已确定 Surface 类型；多 Surface 已输出 Surface Map 并分清 Operate/Portal/Read/Utility 边界与共用/不共用规则
- [ ] **Stage 0.5 Design System / Token 基础已审计并过 Gate S**：Source of Truth/生成物边界清楚；Token 三层与核心语义/状态/主题覆盖、对比度、裸值/任意值基线；共享原语/重复组件/私造控件/override 战争诊断；Foundation Decision（Inherit/Repair/Rebuild/Isolate & Migrate）+ 迁移/回滚/保护项 + 护栏/例外；Gate S 有独立 Design System Reviewer PASS 记录与证据；**没有在脏底座/平行系统上直接页面补丁**
- [ ] **Stage 1 UX/IA 已先行并过 Gate A（UX Focus Gate）**：用户 Job/成功指标/内容/IA/导航/页面组织/**Focus Contract（唯一主焦点/唯一主行动/支持≤2–3/延后）**/**角色×权限×账户状态**/**核心功能交互形式表**/主任务流/错误分类/保存撤销/**内容极值/i18n/性能预算/透明无暗黑**/WCAG 2.2 AA 约束已写入 UX Contract；Gate A 有独立 Reviewer PASS 记录与证据；没有用视觉或设计点掩盖结构问题
- [ ] 核心聚焦：每页/每屏只有一个主 Job/第一眼主焦点/主行动；无等权平铺信息墙/多个竞争 CTA；3 秒/眯眼/去装饰测试通过（真实渲染验证）
- [ ] 交互形式已选对而非沿用传统廉价默认：同一功能有评估 inline/drawer/modal/tabs/steps/表格/卡片/画板/即时筛选/对比等；现代≠堆特效，必要熟悉约定/高风险确认/可访问性保留
- [ ] Audit 只读未改文件；Optimize/Redesign 保护清单（功能/路由/SEO/analytics/表单/法务/a11y/品牌资产/i18n/权限/公共组件 API/测试选择器）与 L1–L4 最小充分干预明确；改版先判 Preserve/Overhaul/Greenfield
- [ ] 视觉方向在 Gate S + Gate A 之后：Direction Plan + 两遍式反默认/两高度检查 + 映射 Foundation Contract 语义 Token/原语（不另起平行体系）；**Gate B1（Visual Direction Gate）由独立 Visual Reviewer 审方向/色彩/字体/布局/材质/动效/内容极值/性能/无障碍可行性并 PASS**；若结构干净仍平庸/模板/没呼吸/没艺术感，已升级 L2/L3 重构构图锚点而非继续 L1 微调；整体老旧已按 §4.4 系统重设视觉方向
- [ ] 设计点只在 UX+视觉方向确定后作辅助：**已用 `content-type-routing.md` 完成 Region Inventory**（每区标出 Surface / 内容类型 / 用户任务 / 默认实现 / 选定机制；默认 `dl`/`ul`/`table`/`p`/`form` 的区域已换成机制或标 `plain-by-intent` 并写理由；Persuade / Experience 无未声明平铺，Operate 可扫描定位，Read 便于查阅）；过一遍 31 母题选 4–8 个相关点（其余不适用），写清内边距/间距/区块衔接/hover/focus/状态/移动降级；187 卡为纯 UX/UI 提示词与角色占位，所有占位映射为目标项目真实内容、语义色映射为设计 token；跨领域按机制复用，无来源品牌/行业文案/虚构数据/品牌化颜色名残留；与 UX Contract 冲突时 UX 优先
- [ ] 真实内容、信任与文案：`real/pictures/absent` 诚实、不编造数字/引述/评价/Logo/假截图；H1/硬事实/CTA 动词+对象/错误原因+修复/空状态行动/去空话；价格/费用/续费/取消/同意清楚可逆、无暗黑模式
- [ ] 真实场景：角色/权限/无权限页、首次/回访/空工作区、身份/账户与高风险/资金流（适用时）、错误分类/恢复、保存/草稿/离开确认/撤销/冲突/离线/防重复提交；内容极值（0/1/多/超长/缺图/迟到）不破版
- [ ] 国际化与可访问性：locale 日期货币/文本膨胀 30–50%/RTL/CJK；WCAG 2.2 AA（键盘全程/focus 不被遮挡/读屏/skip-link/对比实测/200% 缩放/320px reflow/文本间距/拖拽替代/登录/错误可识别）；触控 ≥24px（目标 44px）
- [ ] 性能与加载：LCP/INP/CLS 预算；首屏元素/字体/图片优先级；骨架与防布局跳动；慢网/离线/超时降级；无 console 错误/404/破图/死链
- [ ] 视觉工艺：单焦点/视口、全页 ≤1 常驻自动循环、频率门/语境时长/reduced-motion、字体/色彩/材质/布局家族/色觉/视觉重量/2026 AI tells/Hard Floor 核对；按 `modern-craft-floor.md` §5 色彩/字体/间距/区域衔接/材质图像/细节/状态动效逐项通过
- [ ] **Stage 2.5 Motion Plan 已完成并过 Gate M**：反馈/连续性/编排三类职责分清；路由/视图/Tab/浮层/列表/展开/主题/滚动都有方案且不硬切；退场存在且短于入场；共享元素/持久壳层；减弱动效等价静态构图；令牌映射到 Foundation Contract 且无死令牌；Gate M 有独立 Reviewer PASS 记录；实现后按 `motion-and-choreography.md` §8 在真实渲染中验证连续性、退场、≤100ms 反馈、scroll-spy、无 scroll-jacking、无布局跳动
- [ ] Workbench/Operate：Shell/手势/Token 多主题健康、角色权限、批量/行内保存/冲突、表格数字对齐/tabular-nums、真实图表几何、表单 label/error/autocomplete、认知负荷；**Token 语义消费、无新增裸值/任意值、无重复/私造组件、无 override 战争、同源清扫完成**
- [ ] 移动/无障碍：320/375/390/768 M1–M6；触控 ≥44px 与 24px 底线；no hover-only；safe-area；输入字号 ≥16px；键盘弹起/横屏不遮挡；键盘/focus/对比/语义/非颜色线索/zoom
- [ ] 视觉交付前已过 **Gate B2（Implement 真实渲染）/ Gate B2-P（Prompt-only 规格评审）**：独立 Reviewer 基于真实渲染 + §5 UI/Visual Gate Rubric（含 §5.9 性能）或提示词包 + 验收清单给 PASS 与证据/反例，并抽查 Token/语义变量消费/无新增裸值/组件 fork/override/主题轴一致；Prompt-only 的 PASS 标注“规格通过，未渲染”并附执行后真实渲染 B2 验收清单；若 REWORK 已按 hard failures 返工并重审；总轮次 ≤3，否则 BLOCK 上报；多页项目当前页 Gate B2/B2-P PASS 才推进下一页；Reviewer 结论与轮次纳入交付
- [ ] Implement：已按 Gate 0–4 实际渲染检查（真实 UX 任务流 + 多宽度 + 键盘/触摸/读屏 + 200% 缩放 + 减弱动态 + 内容极值/慢网离线 + 反廉价/诚实），未验证项如实注明；交付含 Foundation Audit/Contract、Token/原语映射、Gate S/A/B1/M/B2 Reviewer 裁决、UX Contract、Focus Contract、Direction Plan、Motion Plan、视觉方向/设计点辅助说明与真实证据；Prompt-only 含未渲染声明与执行后验收清单
