# 0001 地基限定修复与 Portal / Admin 双页面范式

> 注：本决策中「两页共用同一套语义令牌」的部分已被 [0002](0002-split-portal-admin-token-layers.md) 取代；对比度修复、`check:ui` 护栏与双页面范式的其余结论仍然生效。

日期：2026-12-29

## 背景

骨架已具备三套主题 × 明暗、`@theme inline` 语义令牌、自建 `components/ui` 原语与零第三方 UI 库约束，但 2026-12-29 的 Stage 0.5 地基审计发现局部漂移：浅色 `ink-muted` 在 `selected` 等表面不足 4.5:1、`line-strong` 作为控件边界不足 3:1、`*-soft` 徽标文字在部分表面与软底上不足 4.5:1；缺少可执行的样式守卫与例外记录；skip-link 的 `main` 目标契约也未写清。同时，用户希望用两个视觉方向不同的占位页——Portal 门户（`/`）与 Admin 管理端（`/admin`）——展示同一设计系统的规范性。

## 决定

1. 系统状态定为 **Local drift**，Foundation Decision 为 **Repair（限定范围修复）**：只修 `themes.css` 的对比度色值（同步 `themes.md` 与 `THEMES[].preview.accent`），不重建令牌体系、不新建平行 token 层、不改既有原语公共 API。
2. 建立两项可执行护栏：`npm run check:themes`（多处色值同步）与 `npm run check:ui`（3 套主题 × 浅/暗 582 组对比度 + 源码守卫：裸色值 / 局部 CSS 变量 / 主题 id 字面量 / 越界 `!important` / 未登记任意值 / 重复原语），均前置进 `npm run build`。
3. 约定允许配对矩阵：`ink` / `ink-muted` 与 `accent-text` / 状态色纯文字可用于 8 个表面；`*-soft` 徽标只允许叠在 `surface` `canvas` `raised` `field` `well` `subtle`，禁止 `selected` / `sidebar`；`line-strong` 边界与 `focus` ≥ 3:1。偏离默认的写法登记在 [design-system.md](../reference/design-system.md) §12 的 Exception Log。
4. 两个占位页共用品牌令牌、字体、`BrandMark`、`ThemeSwitcher` 与 `components/ui` 原语，但分治壳层与密度：Portal 用独立吸顶页头 + 编辑式长页 + 内联主题切换；Admin 用 `AppShell` 工作台 + Dialog / DropdownMenu / 撤销条。页面专属组合件留在 `pages/portal/` 与 `pages/admin/`，不提升为共享原语。

## 后果

正面：

- 对比度问题在令牌源一次修复，6 种主题组合同时受益；回归由 582 组矩阵与源码守卫自动拦截。
- 例外有明确位置、代价与验证方式，后续页面不需要重复解释，也不会在脏底座上追加页面补丁。
- 两页共享同一套语义令牌与基础原语，却展示 Persuade 与 Operate 两种不同视觉与交互语法，能直接验证骨架的规范性。

负面：

- 浅色 `ink-muted`、状态色与 `line-strong` 比初版更深，浅色主题的柔和度略降；这是达到 WCAG 2.2 AA 的代价。
- 守卫采用白名单维护任意值，新增例外时需要同步脚本与文档；无独立 spacing / z-index token，层级靠固定阶梯约定与文档约束。
- `check:ui` 的 `*-soft` 对比度是 sRGB 合成近似，仍需要在 Gate B2 用真实浏览器计算色复核。

## 备选方案

- **Inherit（直接继承）**：不改令牌、只在新页面避开失败组合。缺点是把已知 AA 缺陷留在共享系统里，后续使用者仍会踩到，且无护栏阻止回归。
- **Rebuild（重建令牌层）**：新增 primitive / alias 三层与生成器。缺点是当前只有局部漂移，重建会扩大改动面并破坏已锁定的主题与组件契约。
- **Isolate & Migrate（新命名空间隔离）**：为 Portal/Admin 建第二套令牌。缺点是形成平行系统，正好违背“同一套设计系统承载两种页面范式”的目标。
