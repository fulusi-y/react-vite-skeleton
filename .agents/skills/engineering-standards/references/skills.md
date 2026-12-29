# Agent Skill 包规范

> 用途：`engineering-standards` 不只规范普通项目，也要能规范/分析 Agent Skill 包本身。
> 适用：`SKILL.md` + `references/` + `templates/`（+ 可选 `scripts/`、`evals/`、`docs/`）的技能包。

## 1. 目录结构

```text
SKILL.md              运行时入口（Agent 只加载它 + 按需 resources）
references/           按需加载的标准/领域参考
templates/            可复制的输出骨架
scripts/              可选：随 skill 发布的运行时脚本，或 dev-only 检查脚本
evals/                可选：触发查询与场景（开发期，不进入运行时主流程）
docs/                 维护文档（版本、决策、评审、时间线；通常不安装）
README.md             可选：给维护者/使用者的 1 页入口
AGENTS.md             可选：本 skill 仓库自己的维护约定
```

安装包通常只带 `SKILL.md`、`references/`、`templates/`，以及确实需要随 skill 运行的 `scripts/`；`docs/`、`AGENTS.md`、`README.md`、`evals/` 一般 dev-only。具体清单写进项目 `AGENTS.md`。

## 2. Frontmatter

| 字段 | 规则 |
|---|---|
| `name` | kebab-case；与目录名一致；改名走迁移/兼容策略 |
| `description` | ≤1024 字符；写清 “Use when … / Not for …”；不写 `<`/`>` 占位符 |
| `metadata.version` | 语义版本；与 dev-log/CHANGELOG 一致 |
| `metadata.category` | 一个稳定的分类 |
| `compatibility` | 运行时/依赖/可选工具；不把未验证能力写成保证 |

description 是触发质量的关键：写“什么时候用”和“什么时候不用”，不要只写“这是一个 XX 工具”。

## 3. 渐进披露

- `SKILL.md` 只放：触发边界、主流程、门禁、完成定义、资源表；细节下沉到 `references/`。
- 主文件预算：建议 <500 行、正文 <12k 字符；超了先拆 reference，不要继续堆。
- 资源表必须能让 Agent 按需找到文件；不要假设 core/其他 skill 固定在某个 sibling 路径。
- `references/` 和 `templates/` 超过 5 个文件时，各加 `README.md` 索引。
- 通用框架和项目实例分开：通用方法留在 skill，项目只写填好的实例。

## 4. 触发评测

- `evals/trigger_queries.json`：正例/负例成对；每条有 `query`、`should_trigger`、`rationale`。
- 通用题放根 `evals/`；站点/宿主专属题放 `profiles/<id>/evals/` 或对应子目录。
- 只定义、没运行，要明确写“未运行 Agent eval”，不要把题目当成已验证。
- 触发描述改动后，至少人工复核正例/负例是否仍成立。

## 5. 版本与验证

- 版本只在一个地方定义（通常 `SKILL.md` metadata）；dev-log/CHANGELOG/current-state 引用它，不重复写多个“当前版本”。
- 每次行为变化：同步 `SKILL.md`、references、templates、tests/evals、dev-log/CHANGELOG。
- 验证至少包括：frontmatter/描述长度、资源文件存在、相对链接、代码块、契约测试；有脚本的跑 `--help` 和负例。
- 真实端到端/Agent eval 未跑时，明确写“未验证”；不要用“文档齐全”代替运行证据。

## 6. 脚本

- 随 skill 发布的运行时脚本与 dev-only 检查脚本分开；在 `scripts/README.md` 登记语言、用途、运行方式、依赖。
- dev-only 脚本按 `references/scripts.md` 命名/复盘；运行时脚本可保留稳定的 verb-object 命名，但要在 `AGENTS.md` 声明例外。
- 脚本必须 stdlib/依赖明确、路径安全、退出码可区分、错误信息可操作。

## 7. 分析一个 skill 时的顺序

1. 先走 `references/quick-understanding.md` 的 10 分钟简报：一句话、一页图、8 个关心点、F1–Fn、三空间、风险。
2. 再看 `SKILL.md` 触发/边界/资源表，确认描述与能力一致。
3. 再看 `references/` 是否有单一事实源、是否有索引、是否和 `SKILL.md` 冲突。
4. 再看 `templates/` 是否是骨架而不是第二份指令。
5. 再看脚本/测试/evals：能跑吗？有负例吗？有真实证据吗？
6. 最后给“能理解/部分能理解/不能理解”的结论 + 缺口，不先甩术语。

## 8. 检查清单

- [ ] 目录名/`name`/description/version 一致，description ≤1024 且含 Use when / Not for。
- [ ] `SKILL.md` 主流程清晰，细节在 references，资源表可达。
- [ ] `references/`、`templates/` 有索引（>5 文件）。
- [ ] 通用框架与项目实例分开，项目路径不写进通用 skill。
- [ ] evals 正负例成对；未运行明确标注。
- [ ] 脚本已登记；运行时/dev-only 分类清楚；有负例/退出码。
- [ ] 版本、dev-log/CHANGELOG、验证记录一致。
- [ ] 没有凭证、真实用户数据、未脱敏截图。
