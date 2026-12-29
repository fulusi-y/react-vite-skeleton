# 0002 Portal 与 Admin 拆分独立的表面令牌层

日期：2026-12-29

## 背景

[0001](0001-foundation-repair-and-dual-surface.md) 把 Portal 与 Admin 定为「同一套语义令牌承载两种页面范式」，两个页面共用 `themes.css` 的 34 个语义色、同一套字体 / 圆角 / 动效预算。实际效果是：门户被迫长成管理端的样子——冷灰工作台台阶、6px 圆角、120ms 反馈、无衬线标题，任何编辑式表达（纸面色、衬线大标题、品牌高亮、更大的圆角与更慢的揭示节奏）要么挤进工作台令牌，要么在页面里写特例。共享在基础层把两种设计语言锁成一种，门户因此显得廉价。

## 决定

1. 令牌拆为三层：**地基**（`foundation.css`：字体栈、缓动、时长、间距、契约映射，不含语义颜色值）→ **表面语义**（`admin.css` 的 `canvas/surface/sidebar/well/chart…` 与 `portal.css` 的 `paper/card/inset/brand/highlight…`，词表与取值独立）→ **契约角色**（共享原语消费的 `canvas/surface/ink/accent/line/focus/soft-mix/elevation-*/surface-display-font/surface-radius-*`，由表面绑定决定取值）。
2. 表面作用域挂在 `data-surface`：Portal 页面根节点为 `portal`，`AppShell` 为 `admin`（未声明时按 Admin 默认表面）。`portal.css` 在 `[data-surface='portal']` 改绑契约并定义 `--portal-*`；Admin 令牌与 `:root` 契约绑定定义在 `admin.css`。
3. 两套表面拥有不同的标题字体（Space Grotesk / Fraunces）、圆角档位（4/6/8/10 与 6/10/16/24px）、阴影、软底比例（12%/18% 与 14%/20%）、动效预算（120/180/320ms 与追加 560ms `animate-reveal`）。同一主题 id 在两个表面各有一套独立配色；`THEMES[].preview` 按 `portal` / `admin` 分开，`ThemeSwitcher` 必须传 `surface`。
4. 共享原语（`components/ui`、`components/common`）保留行为与可访问性内核，只消费契约角色，自动随表面换肤；Portal 页面只用 `portal-*`，Admin 页面与外壳只用 `admin-*`。
5. 护栏升级：`check:ui` 分别校验两个表面 × 3 主题 × 浅/暗的 912 组对比度，校验契约绑定、词表不混用与表面分叉（主色、纸面 / 画布、软底比例、圆角、标题字体必须不同），并拦截跨表面令牌误用；`check:themes` 核对两套 CSS、文档表与按表面的预览色板。

## 后果

正面：

- Portal 拥有完整的编辑式设计语言（纸面、衬线大标题、品牌 + 高亮、柔和大圆角与揭示节奏），Admin 保持紧凑工作台，两者并排一眼可辨。
- 共享原语无需 fork：同一个 Button / Dialog / Badge 在 Portal 下自动呈现品牌圆角 CTA 与纸面浮层，在 Admin 下保持紧凑工作台形态，键盘与焦点行为一致。
- 基础层不再限制单边表达：Portal 可新增 `highlight`、`inverse`、编辑体字号等专属角色，Admin 保留 `sidebar`、`well`、`chart-*`，互不污染。
- 分叉与隔离由脚本强制，回归会直接让构建失败。

负面：

- 颜色与尺度维护量翻倍：每套主题要写两份完整色值（Portal 29 个令牌、Admin 33 个令牌），改主题要同步两个 CSS 文件、四张文档表、结构表与两套预览色板。
- 页面与组件必须记住命名空间：Portal 写 `portal-*`、Admin 写 `admin-*`、共享原语写契约角色，误用会被 `check:ui` 拦截。
- 新增一个 `data-surface` 声明点或一个表面专属工具类时，需要同步 `check-ui` 白名单与文档。

## 备选方案

- **继续共用一套语义令牌，只靠布局区分**（0001 的做法）：实现最省，但门户被工作台色阶、圆角与字体锁死，正是本次要修的问题。
- **完全拆成两个应用、两套组件库**：隔离最彻底，但共享原语与无障碍行为要维护两份，骨架失去「同一套交互内核」的价值。
- **只改色值、不改词表**：保留同一组 `canvas/surface/accent` 名字换皮，门户仍被迫定义 `sidebar` / `well` 这类无意义角色，词表层面依旧被 Admin 绑架。
- **在组件里按表面写分支或 `dark:` 式变体**：把表面差异散落进每个组件，违反「令牌在 `src/styles/` 维护」的边界，也拦不住漏改。
