# 文档

本骨架的文档采用意图式结构：**guides 怎么做事、reference 查事实、decisions 为什么**。项目简介见根 [README](../README.md)，开发约定见 [AGENTS](../AGENTS.md)。

## guides — 我要完成什么

| 文档 | 内容 |
| --- | --- |
| [01-getting-started.md](guides/01-getting-started.md) | 从骨架落地新项目：复制、替换身份与示例页面、换主题、开始写业务 |
| [guides/README.md](guides/README.md) | 指南索引与新增约定 |

## reference — 查具体事实

| 文档 | 内容 |
| --- | --- |
| [architecture.md](reference/architecture.md) | 目录、分层、依赖方向、主题与动效状态流、扩展步骤与脚本 |
| [design-system.md](reference/design-system.md) | 三层令牌体系、双表面词汇与配对约束、动效与连续性规则、组件规格与交互 |
| [themes.md](reference/themes.md) | 主题推导方法 + Portal / Admin 各自的浅色 / 暗色值、结构令牌与预览色板 |
| [current-state.md](reference/current-state.md) | 当前运行方式、阶段、验证记录与已知限制（落地后替换） |
| [reference/README.md](reference/README.md) | 参考索引与各文档的更新时机 |

## decisions — 为什么这样设计

| 文档 | 内容 |
| --- | --- |
| [decisions/README.md](decisions/README.md) | 四段式决策记录规则与索引 |
| [0001-foundation-repair-and-dual-surface.md](decisions/0001-foundation-repair-and-dual-surface.md) | 地基限定修复与 Portal / Admin 双页面范式（共用令牌部分已被 0002 取代） |
| [0002-split-portal-admin-token-layers.md](decisions/0002-split-portal-admin-token-layers.md) | Portal 与 Admin 拆分独立表面令牌层：三层令牌、表面作用域、命名空间守卫与分叉校验 |
| [0003-motion-and-choreography.md](decisions/0003-motion-and-choreography.md) | 动效作为独立第三层：动效契约令牌、View Transition / 保活退场 / FLIP / 滚动揭示、减弱动效与骨架区域扩充 |
| [NNNN-template.md](decisions/NNNN-template.md) | 决策记录模板 |

> 可选目录（如调研 `research/`、关键调整 `adjustments/`）第一次有真实内容时再建，不预建空目录。不建 `notes/`、`misc/`、`temp/` 之类的杂物目录。
