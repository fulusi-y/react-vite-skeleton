# AGENTS.md — {{项目名}} 工程规范

> 通用规范来自 skill `engineering-standards`（按需加载；项目内安装时放 `.agents/skills/engineering-standards/` 或使用全局安装）。本文件只写**本项目的约定**和速查索引；规则冲突时以 skill 为准，项目特例在下方"本项目约定"声明。
> 使用节奏：第一次建规范时加载 skill；日常按本文件执行；本文件没覆盖、规则冲突或要改约定时，再加载 skill 并更新本文件。

## 本项目约定

| 项 | 约定 |
| --- | --- |
| 文档语言 | {{中文 / English}} |
| 文档结构 | {{意图式（guides/reference/decisions） / 领域式（domains/tech/design/reviews）}}；选择理由：{{一句}} |
| 产品目录 | {{如 `windows\`、`src/`}} |
| 产品脚本语言 | {{如 PowerShell（依赖平台原生 API）}} |
| 开发脚本语言 | {{如 Python（HTTP/JSON 迭代）}} |
| 凭证文件（必须 gitignore） | {{逐个列出，如 `config\config.yaml`、`config\*.token`}} |
| 状态快照 | {{`docs/reference/current-state.md` 或领域式等价路径}} |
| 变更时间线 | {{`docs/timeline.md`（若有），业务/技术分区}} |
| 流程规格 | {{`docs/reference/core-flow.md` 或领域式 `docs/tech/flow.md`；用 flow-spec 模板}} |
| 代码分层 | {{如 pages 薄壳 + features/<domain>/；后端按 domain 模块；通用判据见 skill `references/code-organization.md`}} |
| 文件体量预算 | {{如前端建议 ≤200 / 硬上限 250 行；后端模块 ≤500 行；静态数据白名单与历史基线策略}} |
| 代码门禁 | {{如 `npm run lint`（含文件体量守卫与未使用符号检查）、`build`、测试命令}} |
| 解释方式 | 默认 ELI5；README/guides 首段先人话，reference 可深入 |

{{其它项目特有规则，如：命名前缀、发布流程、禁止事项}}

## 迁移状态（仅迁移期间保留本节）

- 目标结构：{{结构图}}
- 待迁移旧目录：{{`business/` → domains/，预计批次 X}}
- **桥接规则：新内容一律进新结构，不得再进以下旧目录**：{{列表}}
- 迁移完成时删除本节。

## 目录结构

{{按所选结构画，含项目其它顶层目录}}

## 速查

| 我要…… | 去 |
| --- | --- |
| 装/跑/切换/排障 | `docs/guides/` |
| 查端口/路径/字段/命令 | `docs/reference/`（意图式）或 `docs/tech/`、`docs/domains/`（领域式） |
| 理解核心流程/数据/状态 | `docs/reference/core-flow.md`（或领域式 `docs/tech/flow.md`） |
| 记录或查看设计取舍 | `docs/decisions/` |
| 建审查/评审档案 | `docs/reviews/` |
| 写开发/验证脚本 | `scripts/`，登记进 `scripts/README.md` |
| 评估/拆分大文件、查代码组织/模块化标准 | skill `engineering-standards` → `references/code-organization.md`；项目阈值/白名单/基线看本文件 |
| 更新项目状态 | `docs/reference/current-state.md`（或领域式等价路径） |
| 记录关键变更 | `docs/timeline.md` |
| 做产品/功能前调研竞品、风格、技术选型 | `docs/research/`（可选，结论回链 decisions） |
| 记录推进中耗时较长的关键调整/返工 | `docs/adjustments/`（可选，不替代 decisions/reviews/timeline） |

## 检查清单（提交前）

- [ ] 新文档按意图路由到正确目录（对照本项目结构），guides 有"验证方法"
- [ ] 新决策用四段式，编号递增；评审走 reviews/ 规范
- [ ] 流程/架构变化已更新流程规格（core-flow / tech flow）
- [ ] 面向新人的 README/guide 首段是 ELI5；高风险没有被比喻弱化
- [ ] 新脚本已登记清单 + 复盘；未硬编码凭证
- [ ] 新代码进入正确领域模块；页面/路由/handler 只做装配，未新增超限文件
- [ ] 修改历史超限文件先拆或未增长；拆分保持公共导出路径/行为兼容并清理死导入/死变量
- [ ] 文件体量守卫、严格类型/未使用符号、构建与相关测试门禁通过
- [ ] 状态变化已同步 current-state；关键转折已追加 timeline
- [ ] 调研有结论与来源并回链 decision/tech/design；重要调整已记 adjustments 并更新稳态文档
- [ ] 相对链接无死链，代码块闭合
- [ ] 凭证文件已 gitignore，文档中无 token/secret
