# References 索引

按需读取，不要一次全读。先看 `quick-understanding`，再按当前任务跳到对应文件。

## 推荐顺序

1. `quick-understanding.md` — 分析任何仓库/skill 的默认 10 分钟简报
2. `flow-analysis.md` — 开发者关心点、三张图、7 字段流程模板
3. `communication.md` — 默认 ELI5 / 按需深入
4. `taxonomy.md` — 文档结构、路由、timeline、research/adjustments 规则、流程/ELI5 落位
5. `reviews.md` — 评审档案、多视角分析
6. `scripts.md` — 脚本分类、命名、登记、复盘
7. `code-organization.md` — 代码组织与模块化规范（预算/拆分/门面/机械门禁）
8. `skills.md` — Agent Skill 包规范（frontmatter/渐进披露/evals/安装）
9. `triage.md` — 已有文档分诊与迁移
10. `hard-rules.md` — 凭证、链接、状态同步

## 文件清单

| 文件 | 回答什么 | 什么时候读 |
|---|---|---|
| [quick-understanding.md](quick-understanding.md) | 怎么快速给出一份开发者简报 | 用户说“分析/理解这个仓库/skill” |
| [flow-analysis.md](flow-analysis.md) | 流程/数据/状态/失败/证据怎么分析 | 需要填 F1–Fn 或做深挖 |
| [communication.md](communication.md) | 默认 ELI5，什么时候深入 | 写 README/guide/评审，或用户要求解释 |
| [taxonomy.md](taxonomy.md) | 意图式/领域式结构、文档路由、research/adjustments/timeline | 新建/迁移文档，决定放哪 |
| [reviews.md](reviews.md) | 评审档案、多角色/多视角 | 做评审、复盘、高风险变更 |
| [scripts.md](scripts.md) | 产品脚本 vs 开发脚本、命名/登记/复盘 | 写脚本、改脚本清单 |
| [code-organization.md](code-organization.md) | 代码分层、文件/函数预算、拆分流程、门面兼容、文件体量门禁 | 评估大文件、规划重构、建立代码组织规范/门禁 |
| [skills.md](skills.md) | Agent Skill 包结构、frontmatter、evals、安装 | 分析/规范一个 skill 包 |
| [triage.md](triage.md) | 已有文档 A/B/C/D 分诊、迁移 | 已有项目规范化 |
| [hard-rules.md](hard-rules.md) | 凭证、链接、状态、流程更新 | 提交前/评审时 |

## 维护规则

- 新增/改名 reference：同步本索引、`SKILL.md` 资源表、`scripts/dev-check.py` 的必需文件（如有）。
- 通用框架和项目实例分开；本目录不写具体项目路径/命令。
- 文件超过 5 个时保留本索引；不要建 `notes/`、`misc/`、`temp/`。
