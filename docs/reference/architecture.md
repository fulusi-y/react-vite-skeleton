# 架构

纯前端 SPA，规范见 [AGENTS.md](../../AGENTS.md)，文档索引见 [docs/README.md](../README.md)。本文记录骨架的结构、依赖方向与扩展方式；业务模块按同样规则生长，不在骨架里预置业务。

## 技术栈

React 19 · TypeScript 7 · Vite 8 · react-router 8 · zustand 5 · Tailwind CSS v4（`@tailwindcss/vite`）· lucide-react

- 无第三方 UI 组件库：`components/ui/` 是自建基础原子层，颜色与几何全部来自设计令牌
- 无 `tailwind.config.js`：`src/styles/foundation.css` 用 `@theme` / `@theme inline` 注册地基原语与语义映射，`admin.css` / `portal.css` 定义两套表面令牌，`animations.css` 用 `@theme` + `@keyframes` 注册动画，`@utility` 注册自定义工具类
- 路径别名 `@/*` → `src/*`（`vite.config.ts` 与 `tsconfig.json` 同步维护）

## 目录

```
src/
├── main.tsx               入口：挂载 App，引入 styles/index.css
├── app/                   应用装配层
│   ├── App.tsx            ErrorBoundary + Providers + RouterProvider
│   ├── providers.tsx      全局 Provider 组装处
│   ├── router.tsx         路由表 + RootLayout（skip-link、data-surface 作用域、layout effect 复位滚动/焦点）+ 根 errorElement（404 与渲染错误区分）
│   ├── ThemeProvider.tsx  主题 / 明暗（含 resolvedMode）→ <html> 同步；切换走 View Transition 交叉淡化
│   └── MotionProvider.tsx 动效偏好（ui-motion）→ html[data-motion='reduced'] 同步
├── assets/                构建期静态资源（图片、字体等）
├── pages/                 路由页面，只组合 features / components，不写业务逻辑
│   ├── PortalPage.tsx     Portal 门户（Persuade）：data-surface="portal"，编辑式页头 / 分区导航与阅读进度 / 滚动揭示分区 / 反白收尾带 / 页脚 / 内联主题切换
│   ├── portal/            仅 Portal 使用：TokenSpecimen（只读 Portal 令牌标本）、SectionNav（分区导航 + 滑动指示条）、SurfaceComparator（同一主题两种表面）、MotionLab（FLIP 重排演示）、SystemInspector（三层令牌叠栈与守护规则检视台）、portalContent（分区与 FAQ 数据）
│   ├── ModelPage.tsx      设计模型页（/model）：八层决策链、设计点检索（任务类型 × 内容类型 → 形态 / 卡 / 母题 → 角色）、四条正交轴、统一槽位词表、12 组色值矩阵、区域→语言、本页 Region Inventory、旧→新迁移对照；挂在 RootLayout 的 portal 作用域下，只消费 portal-* 角色
│   ├── model/             仅设计模型页使用：ChainExplorer（八层决策链 tablist）、DesignPointFinder（设计点检索器）、designPointIndex（skill 的 31 母题 / 187 卡 / 14 内容类型索引）、RegionInventory（本页六区清单）、AxisGrid、RoleVocab（槽位筛选）、ValueMatrix（色值矩阵）、AreaMap、MigrationTable 与 modelContent（文案与数据）
│   ├── AdminPage.tsx      Admin 管理端（Operate）：AppShell 工作台示例，视图 / 项目详情切换走 View Transition
│   └── admin/             仅 Admin 使用：WorkspaceSidebar / Topbar、StatusOverview、UndoNotice、ProjectList、ProjectDetail、ActivityView、SettingsView、ProjectFormDialog 与示例数据
├── features/              业务功能模块，垂直切片
│   └── <模块>/
│       ├── components/    仅本模块使用的组件
│       ├── hooks/         仅本模块使用的取数与逻辑 hooks
│       ├── lib/           仅本模块使用的纯函数
│       ├── types.ts       仅本模块使用的类型
│       └── index.ts       对外唯一出口（页面只从 index 引入）
├── components/
│   ├── ui/                基础原子组件：Button、Input / Textarea / Select（fieldStyles）、SearchField、Badge、Dialog、DropdownMenu、SegmentedControl、Accordion（只消费契约角色与动效契约；浮层 / Accordion 的进出场用 data-state + usePresence）
│   ├── common/            跨模块通用组合组件：ThemeSwitcher（按 surface 取预览）/ BrandMark / ErrorBoundary（只消费契约角色）
│   └── layouts/           外壳与布局：AppShell（Admin 表面，data-surface="admin"）
├── hooks/                 跨模块共享 hooks：useTheme（含 resolvedMode）、useMotion（动效偏好与系统减弱）、useDocumentMeta（页面 title / description / robots）、usePresence（退场保活）、useFlip（列表 FLIP）、useAnimatedNumber（数字补间）、useScrollSpy（滚动分区高亮）
├── stores/                zustand 全局状态：uiStore（theme / mode / motion）等
├── lib/                   第三方库封装与基础设施：cn（clsx + tailwind-merge）、storage、motion（startViewTransition / withViewTransition）
├── utils/                 纯通用工具函数：format 等（不依赖 React / DOM）
├── constants/             站点级静态常量：site、theme（含按表面的预览色板与动效偏好选项）
├── data/                  模拟数据与静态业务数据
├── types/                 全局共享类型：theme（ThemeId / ThemeMode / ResolvedMode / SurfaceId / MotionPreference）
└── styles/                设计系统
    ├── index.css          唯一入口：引入 tailwindcss 与六个样式文件，声明 dark 变体
    ├── foundation.css     共享地基：字体栈 / 缓动原语、清空默认圆角、@theme inline 映射（契约 + Portal + Admin 工具类）
    ├── admin.css          Admin 表面令牌（--admin-*）+ :root 契约绑定（含动效契约）
    ├── portal.css         Portal 表面令牌（--portal-*）+ [data-surface='portal'] 契约改绑（含动效契约）
    ├── base.css           Preflight 之上的全局默认值（排版、选区、焦点环、原生控件、细滚动条…）
    ├── effect.css         特殊视觉效果工具类（portal-halo / glass-bar）
    └── animations.css     关键帧、animate-reveal*、命名时长 / ease-enter / stagger、滚动揭示、进度条、浮层进出场、::view-transition-* 与减弱动效
```

`src/` 之外：`scripts/scaffold.mjs` 用于一键复制骨架；`scripts/check-themes.mjs` 校验主题 id / 色值在 `admin.css`、`portal.css`、文档、按表面的预览色板与 `index.html` 间是否同步（`npm run check:themes`）；`scripts/check-ui.mjs` 校验两个表面的对比度矩阵、表面分叉（含 `--duration-base` / `--ease-enter` 必须不同）、动效契约令牌、死动画令牌、`data-motion` 减弱动效规则与源码命名空间守卫（`npm run check:ui`）。两者均为 `build` 前置。

## 依赖方向

```
types → constants / data / utils / lib → stores → hooks → components → features → pages → app
```

| 层 | 可以依赖 | 禁止 |
| --- | --- | --- |
| `types/` `constants/` `data/` `utils/` | 彼此（按上表方向） | React、DOM、`stores/`、`hooks/`、组件 |
| `lib/` | 第三方库、`types/` | React、`stores/`、`hooks/`、组件 |
| `stores/` | `types/` `constants/` `lib/` `utils/` | React、组件、`hooks/` |
| `hooks/` | `stores/` `data/` `constants/` `lib/` `utils/` `types/` | 组件、`pages/` |
| `components/ui/` `components/common/` | `lib/` `utils/` `constants/` `types/`、`hooks/` | `stores/` `data/`、业务词汇、`features/`、`portal-*` / `admin-*` 表面专属令牌、写死的毫秒 / 缓动曲线（走 `duration-*` / `ease-enter` 契约） |
| `components/layouts/` | 上一层 + `hooks/` + `components/ui/` | `stores/` `data/`、具体业务域逻辑、`portal-*` 令牌 |
| `features/<模块>/` | `components/` `hooks/` `lib/` `utils/` `constants/` `types/` 与模块内部 | 其他 `features/*`、`stores/` `data/`（取数走 hooks） |
| `pages/` | `features/*`（经 `index.ts`）、`components/` `hooks/` `constants/` | `stores/` `data/`、跨模块拼装业务逻辑、跨表面令牌（Portal 页只用 `portal-*`，Admin 页只用 `admin-*`） |
| `app/` | 全部，但不写业务逻辑 | — |

几条落地规则：

- **取数与状态唯一入口是 hooks**：`stores/` `data/` 只被 hooks 引用；`ThemeProvider` 也经 `useTheme()` 读状态
- **feature 自治**：模块私有的组件、hooks、纯函数、类型留在 `features/<模块>/`；出现第二个消费者再提升到 `src/` 对应层
- **模块间组合发生在 `pages/`**：`features/a` 不 import `features/b`；共享状态提升到 `stores/` + 全局 hook
- **`components/ui/` 与 `components/common/` 的区别**：`ui` 是视觉原子（Button、Input、Badge…），`common` 是可跨项目复用的组合件（ThemeSwitcher…）；两者都不含具体业务词汇，都只消费契约角色
- **`lib/` 与 `utils/` 的区别**：`lib` 是对第三方库或浏览器能力的封装（cn、storage）；`utils` 是无副作用的纯通用函数（format）

## 主题与表面状态流

```
types/theme.ts            ThemeId · ThemeMode · ResolvedMode · SurfaceId · MotionPreference
constants/theme.ts        DEFAULT_THEME / DEFAULT_MODE / DEFAULT_MOTION · THEMES / MODES / MOTION_OPTIONS · 按表面的 preview · 校验函数 · storage key（ui-theme / ui-mode / ui-motion）
lib/storage.ts            localStorage 安全读写（不可用时静默失败）
lib/motion.ts             startViewTransition / withViewTransition（flushSync 包裹更新；不支持或减弱动效时同步执行）
stores/uiStore.ts         theme / mode / motion + setTheme / setMode / setMotion（写入 localStorage）
hooks/useTheme.ts         useUIStore 的唯一读取入口 + resolvedMode（system 跟随并订阅系统偏好）
hooks/useMotion.ts        motion 偏好 + reduced（显式 reduced 或系统 prefers-reduced-motion）
app/ThemeProvider.tsx     把 theme / resolvedMode 同步到 html[data-theme] 与 html.dark；首次直接写入，之后用 View Transition 交叉淡化
app/MotionProvider.tsx    把 motion 同步到 html[data-motion='reduced']（跟随系统时移除属性）
app/router.tsx            RootLayout 按路由把 skip-link 与页面包进 data-surface 作用域；layout effect 在 View Transition 快照前复位滚动与焦点
index.html                内联防闪烁脚本：React 挂载前恢复上次的 theme / mode / motion 状态
```

- 主题（`data-theme`）与明暗（`.dark`）挂在 `<html>`，两个独立维度，存储 key 分别为 `ui-theme`、`ui-mode`；动效偏好是第三个独立维度（`ui-motion` → `data-motion`），不随主题或表面切换重置
- **表面**（`data-surface`）挂在页面根节点：Portal 为 `portal`，AppShell 为 `admin`；未声明时按 Admin 默认表面解析。`portal.css` 只在 `[data-surface='portal']` 下改绑契约（含 `--duration-*` / `--stagger` / `--motion-distance` / `--ease-enter`）与定义 `--portal-*`，因此同一个 `Button` / `Dialog` 在不同表面自动换肤并换节奏
- `THEMES[].preview` 按 `portal` / `admin` 各存一套浅 / 暗色板，`ThemeSwitcher` 必须传 `surface`；修改 key、主题 id 或色值时，同步 `admin.css`、`portal.css`、`index.html`、`constants/theme.ts`、`docs/reference/themes.md`，并运行 `npm run check:themes` 校验

## 路由、滚动与页面元信息

- `/` → `pages/PortalPage.tsx`；`/model` → `pages/ModelPage.tsx`（设计模型页）；`/admin` → `pages/AdminPage.tsx`；`RootLayout` 负责 `Outlet`、全局 skip-link 与 `data-surface` 作用域（`/admin` 起首为 `admin`，其余为 `portal`），不包裹任何页面壳层（各页自拥壳层）。
- **路由切换动效**：`RootLayout` 的滚动 / 焦点复位用 `useLayoutEffect`，保证在 View Transition 捕获新快照之前完成；跨表面跳转（Portal ↔ Admin）的 `Link` 带 `viewTransition`，由 `::view-transition-old/new(root)` 做整页交叉淡化（`--duration-slow`、`--ease-enter`）。Admin 内部的视图切换、项目详情开合、主题切换通过 `lib/motion.ts` 的 `withViewTransition` 走同一套过渡；浏览器不支持或减弱动效时直接切换，不报错。
- **skip-link 与 `main` 目标**：`RootLayout` 渲染全页首个可聚焦元素「跳到主要内容」→ `#main-content`；`AppShell` 的 `<main>` 与 Portal 的 `<main>` 都带 `id="main-content" tabIndex={-1}`、`scroll-mt-16 outline-none`，Portal 分区带 `scroll-mt-20`。
- **切路由的滚动与焦点**（`useLocation` + `useNavigationType`）：
  1. 有 hash：下一帧 `target.scrollIntoView()`（初始深链也生效，匹配 `scroll-mt-20`）。
  2. 无 hash 且 `PUSH` / `REPLACE`：`window.scrollTo(0, 0)` 后把焦点交给 `#main-content`（`preventScroll`）。
  3. 初始加载或 `POP`（浏览器后退 / 前进）且无 hash：不覆盖滚动、不抢焦点，保留原生滚动恢复。
- **文档元信息**：`useDocumentMeta({ title, description, robots })` 在运行时更新 `<title>`、`meta[name=description]` 与 `meta[name=robots]`。Portal 为 `index, follow`；Admin 为 `noindex, nofollow`；根错误页也设为 `noindex`。
- **SPA 限制（如实记录）**：纯前端 SPA 无 SSR / 预渲染，静态首包 HTML 的 title / description / robots 是 Portal 默认值，`/admin` 的 `noindex` 在 JS 执行后才写入；没有生产域名与分享图 assets，因此不维护 canonical、OG image 与结构化数据。需要搜索引擎正确抓取 `/admin` 时应由部署层加响应头或在构建期预渲染。

## 样式加载顺序

`styles/index.css`：

```css
@import 'tailwindcss';
@import './foundation.css'; /* 地基原语（字体栈 / 缓动原语）+ @theme inline 语义映射（契约 + Portal + Admin 工具类） */
@import './admin.css';      /* Admin 表面令牌 + :root 契约绑定（含动效契约） */
@import './portal.css';     /* Portal 表面令牌 + [data-surface='portal'] 契约改绑（含动效契约） */
@import './base.css';       /* Preflight 之上的全局默认值 */
@import './effect.css';     /* 特殊效果 @utility（portal-halo / glass-bar） */
@import './animations.css'; /* @theme 动画 + @keyframes + 动效工具 + View Transition + 减弱动效 */

@custom-variant dark (&:where(.dark, .dark *));
```

- 颜色令牌全部在 `admin.css` / `portal.css`；`foundation.css` 里 `--color-*: initial` 清空 Tailwind 默认调色板，确保只能写语义类
- 地基原语（字体栈、缓动曲线）不随主题变化；动效时长 / 距离 / `ease-enter` 与表面语义令牌、契约角色一样随 `data-surface` 绑定（Admin 120 / 180 / 240 / 320ms、`ease-out-expo`；Portal 140 / 220 / 420 / 640ms、`ease-editorial`），`animations.css` 只写 `var(--duration-*)` / `var(--ease-enter)`，不写死毫秒
- `effect.css` / `animations.css` 的 `@utility` 与 `@theme` 会被 Tailwind 扫描，只有用到的类才产出 CSS；`animations.css` 注册的 `--animate-*` 必须有源码消费，否则 `check:ui` 报死令牌
- `portal.css` 在 `admin.css` 之后引入：Portal 根节点上的 `[data-surface='portal']` 契约声明覆盖 `:root` 的 Admin 默认绑定

## 扩展步骤

**加一个页面**：在 `pages/` 新建页面组件，并在 `pages/<页面>/` 放页面专属组合件 → 在 `app/router.tsx` 注册路由（决定它属于哪个 `data-surface`，并在 `RootLayout` 的 surface 判定里覆盖新路径；跨表面跳转的 `Link` 加 `viewTransition`）→ 在页面顶层调用 `useDocumentMeta` 声明 title / description / robots（需要外壳时用 `components/layouts/` 的布局；独立壳层参考 `PortalPage.tsx`）。页面内只使用所属表面的令牌命名空间。

**套用应用外壳**：`components/layouts/AppShell.tsx` 接收 `sidebar` / `header` / `children` 三段内容，负责桌面端侧栏吸顶、顶栏毛玻璃吸顶、窄屏隐藏侧栏与 `<main id="main-content">` 焦点目标（`lg` 以下由页面顶栏承接移动导航），根节点带 `data-surface="admin"`。`pages/AdminPage.tsx` + `pages/admin/` 是完整示例：侧栏导航（滑动指示条）+ 顶栏 + 状态概览（数字补间）+ 项目列表（FLIP / 筛选 / 新建 / 编辑 / 归档 / 撤销）+ 项目详情 + 活动日志 + 设置视图 + 浮层；`pages/PortalPage.tsx` + `pages/portal/` 展示 Portal 独立编辑式壳层、分区导航与阅读进度、滚动揭示分区、主题切换（含表面对比）、FLIP 动效演示与 FAQ 手风琴。

**加一处动效**：先确定它属于反馈（悬停 / 按压 / 开关）、连续性（路由 / 视图 / 浮层 / 列表 / 主题）还是编排（首屏 / 滚动节拍），规则见 `docs/reference/design-system.md` §8。反馈与连续性只用 `animations.css` 的 `duration-*` / `ease-enter` / `data-state` + `@starting-style` 与 `usePresence`；路由 / 视图 / 主题切换走 `lib/motion.ts` 的 `withViewTransition` 或 `Link viewTransition`；列表重排用 `useFlip`（行加 `data-flip-id`）；滚动揭示用 `reveal-view` / `reveal-view-late`，并确保 `prefers-reduced-motion` 与 `html[data-motion='reduced']` 下落到终态可见。新增时长 / 距离令牌要同时在 `admin.css` 与 `portal.css` 的契约里绑定并保持两表面分叉。

**加一个业务模块**：在 `features/<模块>/` 按需建 `components/` `hooks/` `lib/` `types.ts` `index.ts`；`index.ts` 只导出页面需要的组件 / hook。业务类型、数据、纯函数先放模块内；第二个模块也要用时再提升到 `src/types|data|utils`。

**加一个全局状态**：`types/` 定义类型 → `constants/` / `lib/` 放常量与基础设施 → `stores/xxxStore.ts` 建 zustand store → `hooks/useXxx.ts` 暴露读写入口。组件、页面只 import hook。

**加一个基础组件**：按 `docs/reference/design-system.md` §6 规格在 `components/ui/` 新建（只消费契约角色：`bg-surface` `text-ink` `border-line` `bg-accent` `rounded-*` `font-display` `shadow-card` 等，圆角与颜色随表面自动解析；表单控件复用 `fieldStyles.ts` 的 `fieldClassName`；焦点由全局 `:focus-visible` 兜底，浮层组件必须自己处理初始焦点、焦点归还、Esc / 外部点击与 portal，参考 `Dialog.tsx` / `DropdownMenu.tsx`）。不要在 `ui/` 里 import 业务常量、store 或表面专属令牌。

**加一个表面专属组件**：放在 `pages/portal/` 或 `pages/admin/`，直接使用所属表面令牌（`portal-*` / `admin-*`）；需要给共享原语换几何时通过 `className` 传标准类（如 Portal CTA `h-12 rounded-xl`），不要 fork 原语。

**错误兜底**：根级渲染异常由 `app/App.tsx` 的 `ErrorBoundary` 捕获；路由渲染 / 懒加载异常与未匹配地址由根路由 `errorElement` 捕获（404 显示「页面不存在 / 返回门户页」，其余显示「页面加载失败 / 刷新页面」）。两者共用 `components/common/ErrorBoundary.tsx` 的 `ErrorFallback`（只消费契约角色，位于表面作用域外时按默认 Admin 表面渲染），新增子路由无需重复包裹。

**加数据源**：`data/` 放 mock / 静态数据，经 `hooks/`（全局或模块内）暴露；换成真实接口时只改 hooks 及其调用的 `lib/` 封装。

## 构建与脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | Vite 开发服务器（HMR） |
| `npm run build` | 主题一致性校验 + 设计系统护栏 + `tsc --noEmit` + `vite build` |
| `npm run typecheck` | 仅类型检查 |
| `npm run check:themes` | 校验 `admin.css` / `portal.css` / `docs/reference/themes.md` / `THEMES.preview`（按表面）/ `index.html` 是否同步 |
| `npm run check:ui` | 校验两个表面 × 3 套主题 × 明暗的 912 组对比度、表面分叉（含 `--duration-base` / `--ease-enter`）、动效契约与死动画令牌、`data-motion` 规则、源码守卫（裸色值 / 局部令牌 / 主题 id 字面量 / 跨表面误用 / 越界 `!important` / 未登记任意值 / 重复原语） |
| `npm run preview` | 预览 `dist/` |
| `node scripts/scaffold.mjs <目录> [...]` | 复制骨架到新项目并写入项目身份 |
