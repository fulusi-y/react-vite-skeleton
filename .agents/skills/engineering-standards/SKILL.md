---
name: engineering-standards
description: "Engineering standards skill for software projects and repositories: covers documentation (intent/domain structures, reviews, timeline, decisions, optional research/ and adjustments/), dev scripts (naming, registry, retrospective, language choice), code organization & modularity (layering, file/function budgets, safe split/refactor workflow, facade compatibility, ratcheted file-size gates), and credential/status hygiene. Also covers flow analysis and ELI5 explanations. Use when analyzing/understanding a repo or skill, creating or modifying docs or dev scripts, auditing oversized files or planning refactors, or establishing engineering/project standards and gates. For existing repos: audit and report for user approval first; never rebuild from scratch without approval. Forbidden dirs (business/, engineering/, product/, notes/) are migration targets: evaluate → report → approved migration → remove. Branch naming/formatting style may come later; commit messages out of scope. Not for writing feature code."
metadata:
  version: "0.6.0"
  category: engineering-standards
---

# engineering-standards

项目与仓库的工程规范总括：当前覆盖**文档**、**开发/验证脚本**、**代码组织与模块化**、**开发者流程分析**与**解释约定（ELI5）**，后续按需扩展其它领域（分支命名、格式化/命名风格、测试/CI 等）。领域扩展时新增 reference/规则文件，不再改 skill 名（0.6.0 由旧名 `repo-standards` 更名而来）。

四块主能力（平级，但建议先理解再写）：

| 块 | 专业名 | 回答什么 | 规则 |
|---|---|---|---|
| **理解项目** | Project Comprehension（项目理解） | 项目怎么跑？流程/数据/状态/失败/证据在哪？ | `references/flow-analysis.md` |
| **规范文档** | Documentation Standards | 文档放哪、怎么写、怎么评审？ | `references/taxonomy.md`、`references/reviews.md` |
| **规范脚本** | Script Standards | 脚本放哪、怎么命名/登记/复盘？ | `references/scripts.md` |
| **规范代码组织** | Code Organization | 大文件怎么拆、模块边界/体量预算/门禁怎么定？ | `references/code-organization.md` |

横切规则：默认 ELI5 沟通；凭证/状态/链接硬规则；评审档案。工作流仍是：评估已有 → 分诊处理 → 建立/更新规范。

> **最重要的八条：**
> 1. 动手前先分清**新项目还是已有项目**——流程完全不同（见"流程总入口"）。
> 2. 已有项目必须**先理解产品定位**（读 README/代码/AGENTS.md，回答"这是什么产品、给谁用"），才能给出合理的结构建议；结构建议必须**用户拍板**后才执行。
> 3. 已有文档先评估分诊，最少干预；推倒重建必须用户明确批准。领域式目录中禁止的形态（`business/`、`engineering/`、`product/`、`notes/`）是迁移对象：评估 → 报告 → 用户确认 → 逐步迁移并**最终移除**。
> 4. 文档结构**按项目性质二选一**：意图式（guides/reference/decisions）或领域式（domains/tech/design/reviews）；两套都有可选共用目录 `research/`（调研）与 `adjustments/`（关键调整记录）。选择判据见 `references/taxonomy.md`。
> 5. 凭证（secret/token/URL）永不进文档，只写"存放在哪个文件"。
> 6. **持续正确靠 AGENTS.md**：规范化完成时，把"本项目用的结构、路由规则、检查清单"落进 AGENTS.md——后续任何会话/任何 agent 读它就知道往哪放文件，规范才不会漂移。
> 7. **当用户让你分析/理解任何仓库或 skill，默认先给“10 分钟简报”**：一句话 + 一页地图 + 8 个关心点 + F1–Fn + 风险；ELI5 默认，深入按需。不要先甩术语/标准目录。
> 8. **代码组织同理**：先只读审计并给报告，用户拍板后分批拆；通用判据/阈值留在本 skill，项目 `AGENTS.md` 只写层图、预算、白名单/基线、门禁与迁移状态，且规范必须配机械门禁（文件体量守卫等），否则不算完成。

## 默认输出：10 分钟简报

当用户说“分析这个 skill / 理解这个仓库 / 看看这个项目 / 它是怎么跑的”，不要先讲标准目录或术语；先给：

1. **一句话**：这是什么、给谁用、解决什么。
2. **一页地图**：入口 → 关键阶段 → 出口。
3. **8 个开发者关心点**：入口、主路径、输入输出、状态、中间物、失败、证据、扩展。
4. **F1–Fn 流程表**：触发 / 输入 / 处理 / 输出·状态 / 失败 / 证据。
5. **三个空间**：理解项目、文档、脚本，各有什么、缺什么。
6. **风险与未验证**：没跑过、没证据、启发式、待确认。
7. **下一步**：先看哪、拍板什么、补什么。

模板见 `templates/repo-brief.template.md`；执行顺序见 `references/quick-understanding.md`。

## 沟通约定

- **默认 ELI5**：一句话结论 → 生活比喻 → 具体例子 → 下一步。术语先翻译再使用。
- **按需深入**：用户明确说"深入 / 技术细节 / 专业分析"时，再给字段、命令、状态、边界和证据。
- **高风险不简化**：安全、权限、删除、发布等不可逆操作，先用直白语言说清风险和代价，不能用比喻盖过去。
- 详细规则见 `references/communication.md`。

## 使用节奏：一次建立，日常遵守，变更再调用

| 场景 | 用什么 | 做什么 |
|---|---|---|
| 新项目 / 第一次规范 | `engineering-standards` | 评估、分诊、定结构，落地 `AGENTS.md` |
| 日常写文档 / 脚本 | 项目 `AGENTS.md` | 按项目约定放文件、命名、登记；不需要重新加载 skill |
| 评估或拆分大文件 / 建立代码组织规范 | `engineering-standards` + `AGENTS.md` | 按 `references/code-organization.md` 只读审计 → 报告 → 用户拍板 → 分批拆分与门禁 |
| `AGENTS.md` 没覆盖 / 规则冲突 / 要改结构 | `engineering-standards` + `AGENTS.md` | 查通用规则，更新 `AGENTS.md` |
| 多个项目重复出现同一问题 | `engineering-standards` | 沉淀成通用规则/模板，再回写各项目 `AGENTS.md` |

三层分工：

- **通用层**：`engineering-standards`——跨项目复用，按需加载。
- **项目层**：`AGENTS.md`——项目自己的“章程”，每次会话常驻；日常优先按它执行。
- **内容层**：`docs/`——实际文档。

沉淀原则：项目特定 → `AGENTS.md` / `docs/`；跨项目通用 → `engineering-standards`；不要把两者混成一份。

## 范围与演进

| 领域 | 状态 | 规则所在 |
| --- | --- | --- |
| 文档两种结构 + 路由 + 目录 README 索引 + timeline 分区 | ✅ 已覆盖 | `references/taxonomy.md` |
| 评审档案（reviews：编号/模板/状态机/followup/多角色审查） | ✅ 已覆盖 | `references/reviews.md` |
| 调研与关键调整记录（research/、adjustments/，两套通用可选） | ✅ 已覆盖 | `references/taxonomy.md`、`templates/research.template.md`、`templates/adjustment.template.md` |
| 变更时间线（timeline.md 粒度与归档） | ✅ 已覆盖 | `references/taxonomy.md` |
| 开发/验证脚本（命名、登记、复盘、语言选择） | ✅ 已覆盖 | `references/scripts.md` |
| 代码组织与模块化（分层、文件/函数预算、拆分流程、门面兼容、机械门禁） | ✅ 已覆盖 | `references/code-organization.md` |
| 开发者流程分析（控制/数据/状态、中间物、失败、证据） | ✅ 已覆盖 | `references/flow-analysis.md`、`templates/flow-spec.template.md` |
| Agent Skill 包规范（frontmatter/渐进披露/evals/安装） | ✅ 已覆盖 | `references/skills.md` |
| 解释与沟通（默认 ELI5，按需深入） | ✅ 已覆盖 | `references/communication.md` |
| 凭证卫生、状态同步、链接规范 | ✅ 已覆盖（跨领域） | `references/hard-rules.md` |
| 分支命名 / 格式化与命名风格 | ⏳ 后续扩展 | 出现需求时新增 reference 文件，不改 skill 名 |
| 提交信息 | ❌ 不纳入 | 由 AI 提交流程保证，已稳定；若未来质量下降再评估纳入 |

新领域进入范围的条件：同一类问题在 ≥2 个项目里重复出现，才值得沉淀成规范。

## 什么时候用

**用：** 新项目建立文档骨架；已有项目规范文档/脚本；写 guides/reference/decision/review 前确定放哪和格式；做产品/功能前调研竞品/风格/技术选型；记录推进中耗时较长的关键调整；写开发/验证脚本前确定命名和登记；评估已有文档该保留还是迁移；审计超大文件、规划安全拆分/重构、建立代码组织规范或文件体量门禁；用户说“分析这个 skill / 理解这个仓库 / 看看这个项目”；分析一个 skill/工具/自动化流程的开发者关心点；分析/规范一个 Agent Skill 包本身；把复杂流程讲给非技术读者；用户说"整理文档 / 沉淀文档 / 记录一下"时。

**不用：** 写业务功能代码；不需要落盘成文件的一次性问答；用户明确指定了别的文档结构。

## 流程总入口

接到任务先判断项目类型，再走对应场景：

```text
用户要做什么？
│
├─ 分析/理解任何仓库或 skill                  → 场景零（默认 10 分钟简报）
├─ 新项目（docs 骨架还没建 / 空仓库）        → 场景三
├─ 已有项目（已有文档/代码在运转）           → 场景一（先理解产品定位！）
├─ 深入分析一个 skill / 流程（开发者关心点）  → 场景四
├─ 拆分大文件 / 评估代码组织 / 建体量门禁     → 场景五
└─ 会话中有信息要落盘（"整理/沉淀/记录"）    → 场景二点五
（单篇新文档/新脚本                          → 场景二）
```

**已有项目的第一步永远是理解产品定位**：读根 README、AGENTS.md、主要代码结构，能回答三个问题才有资格提结构建议——

1. 这是什么产品？（工具 / 多模块产品 / 库 / 服务）
2. 给谁用？谁会读这些文档？（使用者 / 开发协作团队 / 两者）
3. 文档主体是什么？（操作手册 / 领域规则 / 系统实现）

回答不了就先问用户或继续读，**不带着模糊定位提结构建议**。

### 场景零：快速理解任何仓库 / skill（默认入口）

用户说“分析/理解/看看这个仓库/skill”时，先给 10 分钟简报，不要先讲标准目录：

1. **定读者**：使用者 / 开发者 / 维护者 / 决策者，最想回答哪 3 个问题。
2. **一页地图**：入口 → 关键阶段 → 出口；有两条入口就画两条。
3. **8 个关心点**：入口、主路径、输入输出、状态、中间物、失败、证据、扩展。
4. **F1–Fn**：每条填触发/输入/处理/输出·状态/失败/证据；先粗后细。
5. **三个空间**：理解项目、文档、脚本，各有什么、缺什么。
6. **风险与未验证**：没跑过、没证据、启发式、待确认。
7. **输出**：默认在对话里给 L1 简报；用户要深入时在同一骨架上展开 L2（文件/命令/字段/状态/失败矩阵/测试）。要沉淀时按 `references/quick-understanding.md` 落盘。

禁止：先甩术语/标准目录、只画阶段框、把“文档存在”当成“流程成立”。

### 场景一：已有项目规范化

1. **理解产品定位**：读 README/AGENTS.md/代码结构，回答上面三个问题。
2. **盘点**（只读，不改）：列出所有文档/脚本/README/AGENTS.md，读一遍；涉及代码结构治理时，同时按场景五做只读代码组织审计。
3. **结构建议**：按选择判据给出"意图式 / 领域式 / 维持现状"的建议 + 理由 + 目标结构图。**用户拍板后才进入分诊。**
4. **分诊**：每篇/每目录归入 A/B/C/D 类（见 `references/triage.md`）。
5. **输出评估报告**：表格列出每篇 → 归类 → 打算做什么 → 为什么 + 迁移批次计划。**等用户确认后才执行。**
6. **执行**：默认最少干预。属于"禁止形态"的目录（`business/`、`engineering/`、`product/`、`notes/`）走逐步迁移并最终移除。
7. **落地 AGENTS.md**（必须，见下）。

### 场景一收尾必须：AGENTS.md 落地（持续正确的关键）

规范化做完如果只留下文件、不落地 AGENTS.md，下一个会话/另一个 agent 不知道约定，规范会在两周内漂移回去。所以场景一的最后一步**必须**是生成或合并 AGENTS.md：

- **已有 AGENTS.md**：合并——保留其中有效的项目约定，把结构约定（用的哪种结构、路由规则、迁移中的桥接状态）补进去；冲突处列出差异请用户确认。
- **没有 AGENTS.md**：从 `templates/AGENTS.template.md` 生成，填入本项目约定。
- **必写内容**：
  1. 本项目用的结构（意图式/领域式 + 目标结构图）
  2. 文档路由规则（什么内容去哪，含迁移期间"新内容去哪"的桥接规则）
  3. 迁移状态（哪些旧目录还在、新内容不得再进旧目录）
  4. 检查清单（提交前自检项）
  5. 凭证文件清单（gitignore 对应）
- 迁移是多批次时，每批完成都更新 AGENTS.md 里的迁移状态，直到"迁移完成"标记。

### 场景二：写一篇新文档 / 新脚本

1. 先确定项目用的结构（意图式/领域式），再按 `references/taxonomy.md` 路由。
2. 按对应写作规则写；guides 结尾必须有"验证方法"；面向新读者的首段先 ELI5。
3. 流程规格用 `templates/flow-spec.template.md`，落到 `docs/reference/core-flow.md`（意图式）或 `docs/tech/flow.md`（领域式）。
4. 调研与参考对比 → `docs/research/<topic>.md`（结论先行、带来源、回链 decision）；推进中耗时较长的关键调整 → `docs/adjustments/YYYY-MM-DD-<topic>.md`；架构/实现方案 → 领域式 `tech/<topic>.md`、视觉/UX/设计规格 → `design/<topic>.md`（意图式落 `reference/`）。混了多个意图的长文档先拆开互链。
5. 决策类用四段式，编号递增永不复用；审查评估按 `references/reviews.md` 建档。
6. 脚本按 `references/scripts.md`：命名 `<阶段>-<动作>`，登记进清单，复盘记录。
7. 写完自检：相对链接无死链、代码块闭合、无凭证泄漏；更新目录 README 索引。

### 场景二点五："整理文档 / 沉淀文档 / 记录一下"

用户说这类话时，指**把当前会话中的关键信息落盘成规范文档**：

1. **提炼**：决策（→ decisions）、事实/状态（→ reference/current-state）、坑与流程（→ guides）、流程规格（→ reference/core-flow 或 tech/flow）、调研/参考对比（→ research）、关键调整/返工攻坚（→ adjustments）、脚本（→ scripts/ 登记）、审查发现（→ reviews）。凭证一律排除。
2. **命名**：kebab-case；guides 带编号；decision/review 用下一个编号；adjustments 用 `YYYY-MM-DD-<topic>.md`；research 用 `<topic>.md`；禁止 `doc1.md`、`notes.md`、`temp.md`。
3. **归类**：按意图落位，一文件一意图；不建杂物抽屉目录。通用框架留在 skill，项目实例写项目路径/命令。
4. **落盘前确认**：新建目录/大迁移先列计划；普通单文件直接写，写完报路径。
5. **登记收尾**：更新 docs 索引、current-state（状态变了）、timeline（关键转折）、scripts/README（写了脚本）；research 状态与关联 decision、adjustments 索引一并同步；重要取舍补 decision。
6. **自检**：链接可达、代码块闭合、无凭证；面向新读者的首段是否 ELI5。

判断标准：会话结束后，读者只看仓库就能复现这次交互的关键结论——而不是靠翻聊天记录。

### 场景三：新项目建立规范

1. 理解产品定位（同场景一的三问），按选择判据定结构，从 `templates/` 生成对应骨架（`research/`、`adjustments/` 可选共用目录第一次有真实内容时再建，不预建空目录）。
2. 把项目特有内容（平台、语言、gitignore 清单、结构选择）写进 AGENTS.md 的"本项目约定"节。
3. 业务/产品内容按意图路由：产品边界 → 根 README brief；操作 → guides；业务模块 → 领域式 `domains/` 或意图式 `reference/`；产品取舍 → decisions。
4. 已有 AGENTS.md 的项目走场景一的合并路径，不覆盖。

### 场景四：深入分析一个 skill / 流程（场景零的 L2）

1. **先确认读者和目的**：这份分析给使用者/开发者/维护者/决策者中的谁看？对方最想回答哪 3 个问题？再用 8 个关心点补漏（入口、主路径、输入输出、状态机、中间物、失败、证据、扩展）。
2. **列 F1–Fn**：每条先写“触发 → 产出”，再填 7 字段（触发/输入/处理/输出/状态变化/失败/证据）。
3. **抽三张表**：中间物生命周期、状态转移、失败/恢复；再加证据绑定和所有权。
4. **多视角复核**：大型/高风险时，执行者、宿主/维护者、可靠性/红队、设计/用户、代码审查分别独立看；不要让实现者自己宣布“没问题”。
5. **通用与实例分开**：通用框架留在 `engineering-standards/references/flow-analysis.md`；项目实例用 `templates/flow-spec.template.md` 落到 `docs/reference/core-flow.md`（意图式）或 `docs/tech/flow.md`（领域式）。
6. **对着代码验收**：每条命令/文件/字段都能在仓库里找到；填不出来的写“未验证/缺口”，不要编。
7. **收尾**：更新 docs 索引；关键取舍补 decision；高风险评审按 `references/reviews.md` 建档。

### 场景五：代码组织审计与拆分规范

1. **只读审计**：按 `references/code-organization.md` 盘点分层/模块边界、超大文件、职责混杂、重复/循环依赖、公共导出路径与现有门禁；先不改文件。
2. **输出报告**：给出热点表（文件/行数/职责/问题/风险/建议批次）+ 目标模块图 + 默认阈值/白名单/基线/门禁方案。已有项目的大规模拆分或重排必须**用户拍板**后执行。
3. **分批执行**：先保公共导入路径/测试基线，再按业务域抽模块、纯逻辑、Hook/子组件或后端 handler；每批只做结构拆分，不混业务行为修改；保留 DOM/ARIA/testid/快捷键/状态与副作用顺序；清理拆分引入的死导入/死变量。
4. **落地门禁**：项目必须把文件体量守卫（新增文件硬上限 + 历史超限文件 ratchet 基线）、严格类型/未使用符号检查、构建与相关测试接入 lint/CI；通用判据放在本 skill，项目 `AGENTS.md` 只写层图、阈值、白名单/基线、门禁命令与迁移状态。
5. **收尾**：跑通门禁并检查没有残留/未验证项；耗时较长的调整按 `adjustments/` 记录，正式评估按 `reviews.md` 建档。

## 分诊四类（速查）

| 类 | 判定 | 动作 |
| --- | --- | --- |
| A 保留 | 内容准确 + 结构与项目所选结构兼容 | 原样保留，登记进索引 |
| B 标注 | 内容有价值 + 结构不符 | 原地保留 + 标注旧风格，不强制重写 |
| C 归档 | 内容过时/被取代 | 加"已被 XXX 取代"横幅或移 `archive/`，不删除 |
| D 新建 | 该有而没有 | 按规范新建 |

推倒重建是**例外**，需要用户明确批准；默认 A/B 保留。

## 详细参考

按需读取，不要一次全读：

- `references/quick-understanding.md` — 默认 10 分钟简报的执行顺序、L1/L2 两种深度、禁止事项、落盘规则
- `references/taxonomy.md` — 两种结构定义、选择判据、禁止形态、目录 README 规则、方案文档落位、research/adjustments 规则、timeline 分区与粒度、流程规格/ELI5 的落位
- `references/flow-analysis.md` — 开发者关心点、三张图、7 字段流程模板、中间物/状态/失败/证据、多视角分析
- `references/communication.md` — 默认 ELI5、何时深入、文档/评审/错误信息怎么写
- `references/skills.md` — Agent Skill 包：目录、frontmatter、渐进披露、evals、安装与验证
- `references/reviews.md` — 评审档案：命名、模板要素、两种组织形态、状态机、followup、多角色审查
- `references/triage.md` — 分诊细则、禁止形态的逐步迁移与移除、notes/ 与 changelogs 变体消解、链接修复
- `references/scripts.md` — 脚本两类划分、命名、登记、复盘、语言选择原则
- `references/code-organization.md` — 代码组织与模块化：分层、文件/函数体量预算、拆分流程、门面兼容、机械门禁与审计报告
- `references/hard-rules.md` — 凭证、gitignore、链接、状态同步
- `templates/AGENTS.template.md` — AGENTS 骨架（含"本项目约定"、迁移状态节、检查清单）
- `templates/docs-skeleton/` — docs 目录骨架（意图式；领域式按 taxonomy 定义增删）
- `templates/research.template.md` — 调研与参考模板（问题/结论/参考对象/来源/回链 decision）
- `templates/adjustment.template.md` — 关键调整记录模板（起因/难点/尝试/最终调整/验证/防回归）
- `templates/repo-brief.template.md` — 默认 10 分钟简报模板（一句话/一页图/8 点/F1–Fn/三空间/风险）
- `templates/flow-spec.template.md` — 项目自己的流程实例模板（F1–Fn、中间物、状态、失败、证据）
- `templates/reviews-template.md` — 评审档案模板

## 红线

- 先分清新项目/已有项目；已有项目先理解产品定位，回答不了三问不提结构建议。
- 结构建议、评估报告未经用户拍板，不动已有文件。
- 凭证永不写入任何文档。
- 领域式目录迁移必须逐步进行且最终移除；"两套并存"不是终态。
- 规范化收尾必须落地 AGENTS.md，否则规范必然漂移。
- 调研必须沉淀结论并回链决策，不做收藏夹；关键调整记录只收耗时/重要调整（含验证与经验），不替代 decisions/reviews/timeline。
- 决策/评审编号永不复用；被推翻/复审时新建文件并在旧文件标注。
- 一次评审一个档案，不覆盖历史结论。
- 分析流程不只画阶段图：先过开发者关心点；通用框架和项目实例分开，项目实例必须能对着代码验收。
- 代码组织治理必须先只读审计、报告、用户拍板；不得一次性推倒重排，不得借拆分混入行为或公共 API 破坏；没有文件体量/类型/测试门禁的规则视为未完成。
- 面向用户的解释默认 ELI5；不拿比喻掩盖风险、代价或不确定性。
