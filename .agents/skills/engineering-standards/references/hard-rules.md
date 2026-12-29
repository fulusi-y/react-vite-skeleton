# 硬性规则

违反任何一条都要在评审中指出。

## 1. 凭证卫生

- secret、URL token、节点/账户内容**永不写入任何文档**（包括 decision 的"背景"段、脚本注释、复盘记录）
- 只写"存放在哪个文件"，如：`订阅 URL 在 config\subscriptions.json（gitignore）`
- 凭证文件必须 gitignore；gitignore 由项目在 AGENTS.md"本项目约定"节声明清单
- 截图/日志/示例输出贴进文档前检查是否带 token

## 2. 链接与格式

- 文档间链接一律相对路径
- 提交前自检：无死链、代码块闭合（fence 成对）、表格列对齐
- 语言按项目约定（本规则集默认中文写作，代码/命令/字段名保持英文原样；项目可另选语言，写进项目 AGENTS.md）

## 3. 状态同步

- 项目当前状态变化（部署位置、激活配置、版本、结构）→ 只改 `reference/current-state.md` 并更新其"更新时间"
- 做了有取舍的决定 → 新增一条 decision，不在 current-state 里写理由
- 调研得到结论/被采纳/被推翻 → 更新 `research/` 状态与索引，并回链对应 decision / tech / design
- 关键调整落地 → 记 `adjustments/`（含验证与经验），同步更新 `tech/`/`design/` 稳态事实与 `timeline.md`；有拍板取舍的另派生 decision
- 结构迁移（移动/合并/删除文档）→ docs 索引与相关链接同步修复

## 4. 信息保真

- 重组/迁移已有文档必须信息无损，逐节核对后再删原文
- 删除"被取代"内容前，先在新内容确认替代关系成立
- 复盘记录里的踩坑信息是资产，不因"过时"清理

## 5. 最小干预

- 不为规范而规范：已有文档能保留就保留
- 不预建空目录、不写占位文档；`research/`、`adjustments/` 等可选目录第一次有真实内容时再建（建目录即带 README 索引）
- 规范本身也遵循 KISS：规则数与项目规模成正比

## 6. 流程与解释

- 流程/架构/状态变化 → 更新项目实例的 flow spec（`docs/reference/core-flow.md` 或 `docs/tech/flow.md`），不要只改代码。
- 面向新读者的 README/guide 首段默认 ELI5；高风险/不可逆内容不能只用比喻，必须说清代价和不确定性。
- 通用流程框架留在 `engineering-standards`，项目实例只写真实文件、命令、状态、失败和证据。
