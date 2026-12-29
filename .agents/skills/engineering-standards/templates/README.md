# Templates 索引

模板是**骨架**，不是运行时指令；复制到目标项目后按项目实际填写，不要原样保留 `{{占位符}}`。

| 模板 | 复制到 | 用途 |
|---|---|---|
| [repo-brief.template.md](repo-brief.template.md) | 对话输出；要沉淀时 `docs/reference/project-brief.md` | 10 分钟简报：一句话/一页图/8 点/F1–Fn/三空间/风险 |
| [flow-spec.template.md](flow-spec.template.md) | `docs/reference/core-flow.md`（意图式）或 `docs/tech/flow.md`（领域式） | 项目自己的流程实例：F1–Fn、中间物、状态、失败、证据 |
| [AGENTS.template.md](AGENTS.template.md) | 项目根 `AGENTS.md` | 项目工程规范：文档/脚本结构、代码分层与体量预算、门禁、迁移状态、检查清单 |
| [README.template.md](README.template.md) | 项目根 `README.md` | 1 页入口：一句话、能力、边界、快速开始、先看什么 |
| [reviews-template.md](reviews-template.md) | `docs/reviews/YYYY-MM-DD-<scope>.md` | 评审档案：结论/边界/发现/行动项/待决策 |
| [research.template.md](research.template.md) | `docs/research/<topic>.md` | 调研与参考：研究问题、结论、参考对象、来源、回链 decision |
| [adjustment.template.md](adjustment.template.md) | `docs/adjustments/YYYY-MM-DD-<topic>.md` | 关键调整记录：起因、为什么难、尝试、最终调整、验证、防回归 |
| [docs-skeleton/](docs-skeleton/) | 项目 `docs/` | 意图式 docs 骨架（guides/reference/decisions） |

## 使用规则

- 先确定项目结构（意图式/领域式），再选模板；不要把意图式模板硬塞进领域式项目。
- 模板里的 `{{...}}` 必须替换；占位符留在交付物里视为未完成。
- 流程模板的通用方法留在 `engineering-standards/references/flow-analysis.md`；项目只保留填好的实例。
- `research/`、`adjustments/` 是两套结构共用的可选目录：第一次有真实内容时建目录并带 `README.md` 索引，不预建空目录。
- 新增/改名模板：同步本索引、`SKILL.md` 资源表、必要的 `docs-skeleton` 引用。
