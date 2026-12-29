# 当前状态

> 项目唯一的状态快照；阶段、运行方式或限制变化时只更新本文件，不记流水账。落地新项目后替换以下内容。

## 运行方式

| 项 | 当前值 |
| --- | --- |
| 开发 | `npm run dev` |
| 构建与校验 | `npm run build`（`check:themes` + `check:ui` + `tsc --noEmit` + `vite build`） |
| 单独校验主题 | `npm run check:themes` |
| 单独校验对比度与源码守卫 | `npm run check:ui` |

## 当前阶段

- 骨架阶段：提供两个各自拥有独立令牌层与动效预算的示例页面——`/` 为 Portal 门户（`src/pages/PortalPage.tsx` + `src/pages/portal/`，编辑式标本页：首屏分段揭示、分区导航与阅读进度、滚动揭示分区、主题 × 表面对比、FLIP 动效演示、FAQ 手风琴），`/admin` 为 Admin 管理端（`src/pages/AdminPage.tsx` + `src/pages/admin/`，交互式工作台：概览 / 项目 / 活动 / 设置四个视图 + 项目详情 + 新建编辑归档删除撤销），落地新项目时整体替换；两端共享 `components/ui` 原语，但视觉语言与动效节奏由各自表面令牌决定。
- 地基状态：Local drift → 限定范围 Repair（见 [decisions/0001](../decisions/0001-foundation-repair-and-dual-surface.md)），随后按 [decisions/0002](../decisions/0002-split-portal-admin-token-layers.md) 拆分为三层令牌：`foundation.css`（字体栈 / 曲线 / 契约映射）+ `admin.css`（`admin-*`，`:root` 默认表面）+ `portal.css`（`portal-*`，`[data-surface='portal']` 下重绑契约）。三套主题 × 明暗 × 两个表面 = 12 组；`npm run check:ui` 校验 912 组对比度、表面分叉、契约绑定与源码守卫。
- 动效层：按 [decisions/0003](../decisions/0003-motion-and-choreography.md) 把动效作为独立第三层（UX → UI → Motion）：动效契约令牌按表面绑定（Admin 120 / 180 / 240 / 320ms + `ease-out-expo`，Portal 140 / 220 / 420 / 640ms + `ease-editorial`）；路由 / Admin 视图 / 项目详情 / 主题切换走 View Transition 交叉淡化，浮层与撤销条用 `data-state` + `@starting-style` + `usePresence` 保活退场，列表增删重排用 FLIP（`useFlip`），Accordion 用行高过渡，首屏用 stagger 揭示，Portal 分区用 `animation-timeline: view()` 滚动揭示与 `scroll-progress` 阅读进度，滚动分区高亮由 `useScrollSpy` 驱动；动效偏好（跟随系统 / 减弱）写入 `ui-motion` → `html[data-motion]`，与系统 `prefers-reduced-motion` 一起落到等价静态构图。
- 主题实时预览：Portal 首页「主题」区内联切换 ThemeSwitcher；Admin 通过侧栏「外观」打开 Dialog 或进入「设置」视图。
- 尚未接入后端、鉴权与真实数据源；Admin 的示例项目、最近活动与撤销条只保存在当前会话状态里（设置视图的「重置示例数据」可恢复初始示例）。

## 验证记录

| 日期 | 验证 |
| --- | --- |
| 2026-12-27 | `npm run build` 通过；工作台示例的新建 / 编辑 / 归档 / 删除、搜索筛选、外观切换与移动端布局已在浏览器验证 |
| 2026-12-29 | Foundation Gate S（Repair）与 UX Gate A 通过；`npm run build` 通过（主题 6 组、对比度 582 组、源码守卫、类型检查、生产构建）；浏览器实测 Portal 与 Admin：320 / 375 / 390 / 768 / 1024 / 1440 无横向溢出，6 组主题 × 明暗真实计算色达标（正文 / 次要文字 / 徽标含行悬停 / 控件边界 / 焦点 / 分布条），skip-link、hash 深链、PUSH 置顶聚焦、POP 滚动恢复、Dialog / Dropdown 焦点归还、SegmentedControl 键盘、删除撤销（焦点移入撤销按钮、暂停计时、8 秒自动消失不抢焦点、恢复原位并回行触发器）、0 项目与筛选无结果、40 字长名称 + 120 字说明、reduced-motion 均通过 |
| 2026-12-29 | Visual Gate B2：Portal Round 1 PASS；Admin 首轮因表单控件 14px（iOS 聚焦放大风险）返工，已把共享字段字号提升为 16px 并复核 390 / 768 新建、编辑、校验错误、搜索框（16px、36px 高、无裁切、无溢出），Round 2 PASS；两页 Token / 主题 / 键盘 / 极值 / reduced-motion 全部通过 |
| 2026-12-29 | 表面令牌分叉（决策 0002）：`npm run build` 通过（主题 12 组、对比度 912 组、表面分叉与契约绑定校验、源码守卫、类型检查、生产构建）；无头浏览器实测 Portal 与 Admin 浅 / 暗：320 / 390 / 500 / 1440 无横向溢出，Portal H1 为 Fraunces 40px、Admin H1 为 Space Grotesk，两端令牌类互不串用 |
| 2026-12-29 | 动效层（决策 0003）：`npm run build` 通过（主题 12 组、对比度 912 组、动效契约分叉 / 死动画令牌 / `data-motion` 规则校验、类型检查、生产构建）；无头 Chromium 实测：Portal 首屏 stagger 揭示、滚动揭示落到可见、阅读进度条与分区导航指示条随滚动移动、表面对比切换主题重着色、MotionLab FLIP 重排；Admin 视图切换 / 项目详情开合 / 主题切换产生 View Transition 伪元素、Dialog / Dropdown / 撤销条进出场（`open → closed → 卸载`，退场期间 `inert`）、新建与删除触发 FLIP 与数字补间、编辑弹窗字段复位、重置示例数据；显式减弱动效（`data-motion="reduced"`）下滚动进度条隐藏、揭示 `animation: none`、Dialog 立即卸载、FLIP 0 动画；320 / 390 / 1440 两端无横向溢出、无控制台错误 |
| 2026-12-29 | 规范区改版（母题 31 反平铺）：Portal `#system` 由两列定义列表改为 `SystemInspector` 检视台——三层令牌叠栈（tablist，点击 / ↑↓ / Home / End 切换并聚焦）联动右侧令牌与守护规则面板，下方为 `npm run build` 四道检查流水线；`npm run build` 通过；无头浏览器实测 1440 / 390 / 320 无横向溢出，点击与方向键切换时面板标题、令牌数与 `aria-selected` 同步更新，深色 `nordic-emerald` 下令牌与对比正常；skill `ux-ui-craft` 同步升至 3.11.0（新增 `content-type-routing.md`：Region Inventory 模板、14 类内容类型 × Surface 路由、无卡兜底协议；Stage 3 必做区域清单；母题 31 按 Surface 修正；Gate 3 第 12 项） |

## 已知限制

1. 示例数据不持久化，刷新页面即重置。
2. 样式只能使用已注册的令牌：页面按表面用 `portal-*` / `admin-*`，共享原语用契约角色类；Tailwind 默认调色板已在 `foundation.css` 清空；跨表面混用与未登记任意值由 `check:ui` 拦截。
3. 纯前端 SPA 无 SSR / 预渲染：`index.html` 的 title / description / robots 是 Portal 默认值，`/admin` 的 `noindex, nofollow` 在运行时 JS 写入；没有 canonical、OG image 与结构化数据（无生产域名与分享图 assets）。
4. 外部 Google Fonts 样式表是渲染阻塞资源（`display=swap` 只作用于字体文件）；字体不可用时回退系统栈，布局依赖字体度量可能略有偏移。
5. 单语言 `zh-CN`，无语言切换与 RTL；日期时间为相对中文文案。
6. `md+` 列表名称 / 说明单行截断并保留 `title` 全文，`<md` 与 200% 缩放换行；键盘 / 触屏查看完整长名称需通过编辑弹窗（或读屏直接读取 DOM 全文）。
7. 单用户本地模式，无角色 / 权限、加载中 / 离线 / 部分失败状态（同步本地示例数据）。
8. 动效渐进增强：View Transition 依赖浏览器支持，不支持或用户开启减弱动效时路由 / 视图 / 主题切换退化为直接切换；滚动揭示与阅读进度依赖 CSS scroll-driven animations，不支持的浏览器直接呈现终态内容；FLIP、数字补间与指示条滑动在减弱动效下跳过。
