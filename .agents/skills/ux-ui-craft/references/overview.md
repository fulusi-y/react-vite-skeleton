# ux-ui-craft · 总览与阅读地图

> 版本 **3.11.0** · 纯 Markdown 提示词型 skill（无脚本、无依赖、无演示资源）。  
> 你是 AI 助手时，先读 [`../SKILL.md`](../SKILL.md) 的定位/工作流/模板，再按本页地图按需加载参考文件；不要一次全读 187 张卡。

## 1. 一句话定位

**UX 优先的 UX/UI 设计、审查与优化**：先审计**设计系统 / Token / 组件地基**（Source of Truth、Token 三层、共享原语、迁移/护栏；不在地基不规范的代码上直接打页面补丁），再让产品“合理”（用户任务、内容、IA/导航、页面组织、交互形式、任务流、状态、真实场景），再让界面“高级”（视觉方向、排版/色彩/材质工艺），**再做动效与连续性编排（Motion Plan：反馈/连续性/编排，路由/视图/浮层/列表/主题/滚动）**，设计点只在需要具象化/找变体时辅助，最后用真实渲染与独立 Reviewer Gate（S/A/B1/M/B2）验证。冲突时永远真实内容/UX/Foundation Contract 优先，设计点不驱动流程；**动效不是最后加的糖，克制也不等于静止**。

## 2. 文件地图与阅读顺序

| 顺序 | 文件 | 解决什么 | 何时读 |
|---|---|---|---|
| 入口 | [`../SKILL.md`](../SKILL.md) | 定位/不能做、核心原则、任务模式、Stage 0→5（含 0.5、2.5）工作流、Gate S/A/B1/M/B2 规则、8 个提示词模板、路由、误用、自查 | 每次开始 |
| 0 | 本文件 `overview.md` | 阅读地图、优先级、术语、多页推进/范围缩放、维护约定 | 第一次用/忘记读哪份 |
| 1 | [`design-system-and-tokens.md`](design-system-and-tokens.md) | **Design System / Token / 组件地基**：Source of Truth、Token 三层/类别/健康、组件/样式架构审计、Inherit/Repair/Rebuild/Isolate & Migrate、Token 映射/主题轴、组件契约、安全迁移、护栏验证、Foundation Contract 模板、§10 Gate S 清单 | **Stage 0.5 首先读**；旧项目/Implement/改 token 或组件前；大建/页面修补前 |
| 2 | [`ux-architecture-playbook.md`](ux-architecture-playbook.md) | Stage 1：Discover 五步/内容/IA/页面组织/交互形式 §6.5/Focus Contract §6.6/真实场景 §6.7/性能与兼容 §6.8/透明/隐私/素材授权/反暗黑 §6.9/WCAG 2.2 AA §6.10/UX Contract §7/Gate §9（§9.2 Gate S、§9.3 Gate A、§9.4 Gate B1、§9.5 Gate B2/B2-P） | 每次 Create/Optimize/Redesign；Audit 先做 UX/地基诊断 |
| 3 | [`surface-component-playbook.md`](surface-component-playbook.md) | Surface 边界与 Surface Map §0；Utility 专项（320–420px/Shadow DOM §0.3）；单组件状态/弹层/8 状态；Operate/Workbench 壳层、信息减法/禁用态降噪、手势、触感微交互参数、Token 三层与多主题；Read；移动真实细节 | 多 Surface、单组件、后台/文档/移动端 |
| 4 | [`optimization-playbook.md`](optimization-playbook.md) | 八维审查 + §3.3 Operate/Workbench 壳层快查 8 问 + §3.4 横向防漏、根因、L1–L4、口语→动作、审美上限 L2/L3、整体视觉方向升级、改版保护、Audit/Optimize 报告模板、§7.4 Design/Improve 契约、§7.5 验证矩阵、验证清单 | Optimize/Redesign/Audit |
| 5 | [`modern-craft-floor.md`](modern-craft-floor.md) | Direction Plan/反默认/2026 AI tells、Hard Floor、例外协议、视觉默认、Gate 0–4（含 B2-P）、§5 UI / Visual Gate Rubric（含 §5.9 性能/加载） | Gate S + Gate A 通过后定视觉与 B1/B2 验收 |
| 5.5 | [`motion-and-choreography.md`](motion-and-choreography.md) | **动效与连续性编排**：反馈/连续性/编排三类职责、Motion Plan 模板、路由/视图/浮层/列表/展开/主题/滚动规则、Surface 动效语法、令牌与实现、减弱动效静态构图、slop/反向 slop、Gate M/B2 判据 | **Stage 2.5 首先读**；Gate M 与 B2 动效验收；路由/视图/浮层/主题/滚动动效设计 |
| 6 | [`core-design-points.md`](core-design-points.md) | 31 个跨领域核心母题 + 跨领域复用原则 + 具象化决策卡 | UX + 视觉方向确定后，按需选 4–8 个辅助 |
| 6.5 | [`content-type-routing.md`](content-type-routing.md) | **内容类型 × Surface 路由手册**：Region Inventory 模板、Surface 判定、14 类常见内容类型的平庸默认与合理形态、无卡兜底协议、反模式 | **Stage 3 第一步必读**；任何区域看起来“只是文字/列表/表格/表单”时 |
| 7 | [`design-points/overview.md`](design-points/overview.md) + 6 个维度文件 | 187 张纯 UX/UI 领域变体/构图实例/提示词底料（首屏 47 / 导航 39 / 陈列 40 / 转化 23 / 交互 12 / 叙事 26）；不含来源品牌/行业名词/示例文案/虚构数据，内容角色占位映射到目标业务 | 需要具体变体时按需读 1–2 个维度、1–3 张卡 |

研究资料（不参与运行时）在仓库 `skills/_research/ux-ui-skills/`：landscape、core-techniques、deep-transfer-notes、interface-craft-diagnosis、ux-focus-checklist、minimal/。

## 3. 任务模式 → 阶段与门卫

| 模式 | 起点 | 阶段路径 | 出口 |
|---|---|---|---|
| **Create** 新建 | Design Read | Stage 0 → **0.5 Foundation（Gate S）** → 1（UX Contract）→ Gate A → 2（Direction Plan）→ Gate B1 → **2.5（Motion Plan）→ Gate M** → 3（设计点辅助/实现）→ Gate B2（Implement）或 B2-P（Prompt-only）→ 4 交付 → 5 验证 | 仅 Prompt-only 或 Implement 均可；交付含 Gate 结论/证据；Prompt-only 标注未渲染 + 验收清单 |
| **Optimize** 优化 | Design Read + 八维/真实场景防漏 | **受触及范围 Foundation 快审（Gate S：健康引用/脏则修复或隔离）** → Stage 1 UX 诊断 → 受影响部分 UX Contract → 仅 L1：复用已有 Gate A/B1/M 依据（写范围声明），L2–L4 或触及结构/方向/Token/组件/动效编排：重过 Gate S/A/B1/M → 最小充分实现/提示词 → Gate B2（或 B2-P） | 保留原有身份/功能/范围外内容；未触结构不形式化重写全流程 |
| **Redesign** 改版 | Audit Baseline + 保护清单 | **Foundation Audit/Decision（Gate S）** → Preserve/Overhaul/Greenfield → UX Contract → Gate A → Direction Plan → Gate B1 → **Motion Plan → Gate M** → 设计点/实现 → Gate B2（或 B2-P）→ 回归 | 保留产品真相/功能/路由/SEO/analytics/法务/a11y |
| **Audit** 只读 | Design Read + 真实走查 | 用 Gate S/A/B1/M/B2 标准作诊断镜头：**Design System/Token 健康** + UX/IA/流程/内容/状态/真实场景优先诊断 → 视觉诊断 → 动效连续性诊断 → 报告 | 只读不改文件、不进入返工循环、不宣称成品 PASS；未看渲染注明未验证；修复转 Optimize/Redesign |

**门卫链（页面级）**：

```text
Gate S · Design System Foundation Gate（Design System Reviewer：事实源/Token 三层/原语/样式架构/Foundation Decision/迁移/护栏）
  → Gate A · UX Focus Gate（UX Reviewer：UX/IA/交互形式/内容/状态/真实场景/核心聚焦）
  → Gate B1 · Visual Direction Gate（Visual Reviewer：方向/色彩/字体/布局/材质/动效方向，映射 Foundation Contract）
  → Gate M · Motion & Continuity Gate（Visual Reviewer：Motion Plan 的反馈/连续性/编排、退场、主题/滚动/减弱动效、令牌无死令牌）
  → Gate B2 · Visual Craft & Render Gate（Implement：真实渲染 + §5 Rubric + §5.9 性能 + 连续性实测 + Token/原语消费）
    或 Gate B2-P · Prompt Spec Review Gate（Prompt-only：提示词/规格自洽可执行 + 验收清单；标注未渲染）
结论：PASS / REWORK（回对应阶段并重审）/ BLOCK（缺输入/矛盾/3 轮仍不过 → 上报用户）
```

- Builder 不能自审自过；Design System / UX / Visual Reviewer 分开；Reviewer 只读、逐项给证据并主动找反例。
- 同一 Gate 最多 3 轮（R1 初检 → R2 返工复审 → R3 最终复审）；第 3 轮仍非 PASS 不降标准，BLOCK 上报。多页项目：维护状态表（Gate S 一次 + 逐页 A/B1/M/B2 或 B2-P），**当前页 Gate B2/B2-P PASS 才推进下一页**；共性系统问题先修系统（必要时重过 Gate S/M）再批量复审。
- **范围缩放与复用**：已 PASS 的 Foundation Contract/UX Contract/Direction Plan/系统 tokens 在本次改动不触及时可引用（注明版本与范围），不重复形式化重写；一旦触及 IA、流程、交互形式、视觉方向、Token/组件系统或用户可见结果，必须重过受影响 Gate。审查深度随范围缩放，硬标准不降；**Implement 的 Gate B2 必须看真实渲染，Prompt-only 走 Gate B2-P 且不得冒充已渲染验证**；Audit 用同一标准诊断但不返工、不改文件。
- 单组件走 `surface-component-playbook.md` §1 + `design-system-and-tokens.md` §6（先查共享原语/Token 映射，禁止私造/平行层）；微调/L1 打磨可复用已有方向，但 Implement 真实渲染 B2 / Prompt-only B2-P 检查不可省。完整模式 × Gate 矩阵见 `ux-architecture-playbook.md` §9.1.1；Gate S 清单见 §9.2 与 `design-system-and-tokens.md` §10。

## 4. 优先级与冲突裁决

当要求互相冲突时，从高到低：

1. **用户明确 brief + 产品事实 + 合规/安全/隐私 + 真实内容**（不编造、不暗黑、不破坏法务/可访问性）
2. **UX Contract / Focus Contract**（任务、IA/导航、页面组织、交互形式、流程与状态、角色/权限、真实场景）
3. **已通过的 Foundation Contract / Design System 约束 / Token 三层与组件边界**（事实源/生成物/原语映射/主题轴，不另起平行系统）
4. **已通过的 Visual Direction Plan / 品牌与 Surface Map**（视觉方向必须映射 Foundation Token/原语，不得为了风格改坏地基）
5. **设计点辅助（Region Inventory / 31 母题 / 187 卡）**：只增强表达；与上游冲突时放弃效果或回 Stage 2 重审 B1
6. **个人审美偏好**：写进 P1/P2 建议，不伪装成 hard failure
7. 用户要求跳过门卫/降低标准时：说明风险与代价，不静默通过；硬安全/合规问题拒绝绕过。可交付“未验证/带风险”的提示词，但不得声称已验证或 PASS。

## 5. 关键术语

| 术语 | 含义 |
|---|---|
| **Surface** | 当前路由/屏幕/区域的主导任务类型：Persuade / Experience / Operate / Read / Utility；判断单位不是公司行业或入口来源 |
| **Surface Map** | 多 Surface 项目的路由/区域 → Surface → 任务 → 密度/表达/动效档位 → 壳层/组件 → 共享/专属 tokens 映射 |
| **Design Read** | 动手前 6 行读现场：Surface、现状、成功信号、方向/密度、素材槽位、约束/假设 |
| **UX Contract** | Stage 1 交付物：目标/用户/成功指标/Focus/角色权限/内容/IA/页面组织/交互形式表/任务流/状态/真实场景/性能/验收/保护项 |
| **Focus Contract** | 每页单主 Job、单第一眼主焦点对象、单主行动、支持信息 ≤2–3、3 秒/眯眼/去装饰测试 |
| **Direction Plan** | 视觉方向：4–6 命名色、1–2 字体角色、布局概念、3 条独有原则、素材清单、Motion direction（表面动效性格 + authored moment）、反默认 |
| **Motion Plan** | Stage 2.5 交付物：屏/区域/状态 → 动效方案（路由/视图/浮层/列表/展开/主题/滚动/退场/减弱动效/令牌/降级） |
| **Design System Foundation（Stage 0.5）** | Source of Truth、Token 三层（Primitive→Semantic→Component alias）、共享原语/重复组件、生成物边界、主题/密度/圆角轴、动效令牌、样式架构 |
| **Foundation Contract** | Stage 0.5 交付物：诊断状态、Inherit/Repair/Rebuild/Isolate & Migrate 决策、Token/原语映射表、迁移/alias/回滚/保护项、护栏/例外、切片计划 |
| **Gate S / A / B1 / M / B2** | Design System Foundation / UX Focus / Visual Direction / Motion & Continuity / Visual Craft & Render 五道独立门卫（Prompt-only 在 B2 用 B2-P 规格评审；Audit 用同一标准诊断） |
| **PASS / REWORK / BLOCK** | 通过 / 按 hard failures 返工回原阶段 / 需用户决策或缺输入受阻 |
| **L1–L4** | 打磨 / 区域重构 / 页面级重排 / 改版或新建；优化默认选最小充分级别 |
| **Region Inventory** | Stage 3 第一步：用 `content-type-routing.md` 逐区域标出 Surface / 内容类型 / 用户任务 / 默认实现 / 选定机制 / 参考卡；默认 HTML 平铺需换成机制或标 `plain-by-intent` |
| **31 母题 / 187 卡** | `core-design-points.md` 核心母题与 `design-points/` 领域变体，仅作辅助参考 |
| **WCAG 2.2 AA** | 默认可访问性基线（无项目更高标准时）：键盘/焦点/对比/读屏/200% 缩放/320px reflow/触控/拖拽替代/登录/错误提示等 |

## 6. 结构与维护约定

- **为什么只有 `SKILL.md` + `references/`**：本 skill 的主体是可复用的设计判断与流程（知识/方法型），运行时不执行脚本、不生成固定工程、不依赖宿主专有配置；因此不建空的 `scripts/`、`templates/`、`examples/`、`agents/`。同类多文件夹 skill 的 `scripts/`、`examples/`、`agents/` 等各自承载可执行检测器、可运行示例、宿主元数据等契约；没有对应契约的目录只是空壳。按最小充分骨架原则，`SKILL.md` + `references/`（含本总览）即规范结构。
- **何时才加目录**：出现确定性重复计算/检测器才加 `scripts/` 并配测试；需要独立可复制模板文件才加 `templates/`；需要行为回归用例时再加 `evals/`（并定义契约，不建空目录）。
- **纯 Markdown**：`references/` 与 `SKILL.md` 不含演示代码、图片、脚本、构建依赖；设计点示例词/品牌名只解释机制，使用时要映射成目标业务。
- **版本**：`SKILL.md` frontmatter `metadata.version`（当前 3.11.0）；`SKILL.md`、本文件、`skills/README.md`、`references/` 目录树需同步更新。
- **沉淀新模式（Pattern Capture Loop）**：遇到用户认可的新模式，按 4 步沉淀——① 去业务化（剥项目名/路由/变量，只留功能类别）→ ② 提炼四要素（何时使用 / 结构蓝图 / 手感参数 / 避坑）→ ③ 同步对应根因、Gate/验收清单与卡片索引 → ④ 重跑链接/围栏/卡数/版本校验；来源记录到 `_research`。
- **自检**：本地 Markdown 链接有效；代码围栏成对；187 张卡数量（47/39/40/23/12/26）；frontmatter `description` ≤200 字符（兼容严格宿主）；版本字符串一致；改完更新 `skills/README.md` 说明。
