# React Vite Workspace · Web 规范

> 只写不可协商的约束，其余由实现者判断。

## 0 · 技术栈

- React 19 + TypeScript 7 + Vite 8，路由 `react-router` 8
- 状态 `zustand` 5，只出现在 `stores/`
- 样式 Tailwind CSS v4（`^4.3.5`）+ `@tailwindcss/vite`
  - 无 `tailwind.config.js`：令牌写 `@theme`，自定义类用 `@utility`
  - 默认调色板已在 `foundation.css` 用 `--color-*: initial` 清空，只能使用注册的语义色
  - 不装 PostCSS / autoprefixer，不用 v3 写法（`theme.extend`、大面积 `@apply`）
- 图标 `lucide-react`；类名合并用 `@/lib/cn`（clsx + tailwind-merge）
- **不引入第三方 UI 组件库**（shadcn/ui、Radix、MUI、Ant Design 等）；基础组件自建在 `components/ui/`
- 现有栈能满足就不加依赖

## 1 · 目录与依赖边界

纯前端，不引入 `domain` / `services` / `repository`。

```
src/
├── main.tsx               入口：挂载 App，引入 styles/index.css
├── app/                   App · router · providers · ThemeProvider · MotionProvider
├── assets/                构建期处理的静态资源
├── pages/                 路由页面，只组合 features 与通用组件
├── features/              业务功能模块，按业务域垂直切片
├── components/
│   ├── ui/                无业务的基础原子组件（Button…），只消费共享契约角色
│   ├── common/            跨模块通用组合组件（ThemeSwitcher…），只消费共享契约角色
│   └── layouts/           外壳与布局（AppShell…），属 Admin 表面
├── hooks/                 跨模块共享 hooks（useTheme · useMotion · usePresence · useFlip…），取数与状态的唯一入口
├── stores/                zustand 全局状态与动作（uiStore）
├── lib/                   第三方库封装与基础设施（cn · storage · motion）
├── utils/                 纯通用工具函数（format…）
├── constants/             站点级静态常量（site · theme）
├── data/                  模拟数据与静态业务数据
├── types/                 全局共享 TS 类型
└── styles/                设计系统：index · foundation · admin · portal · base · effect · animations
```

放置准则：默认放模块内；出现第二个消费者时提升到 `src/`；不预建「以防万一」的共享层。

硬边界：

1. `types/` `constants/` `data/` `utils/` 不依赖 React 与 DOM；`lib/` 不依赖 React
2. `components/ui/` `components/layouts/` 不含业务词汇；`components/common/` 只放跨模块复用且与具体业务域无关的组合组件
3. 组件与页面一律不直接 import `stores/` `data/`，取数与读写状态必须经 hooks；hooks 分两层 —— 跨模块 → `src/hooks/`，仅本模块 → `features/<模块>/hooks/`；`stores/` `data/` 只被 hooks 层引用（`app/` 的 Provider 同样经 hooks）
4. `features/<模块>/` 之间不互相 import：组合在 `pages/` 层做，共享状态走 `stores/` + 跨模块 hooks
5. 依赖方向：`types → constants / data / utils / lib → stores → hooks → components → features → pages → app`
6. **表面令牌边界**：Portal 页面（`pages/PortalPage.tsx`、`pages/portal/`）只用 `portal-*` 令牌；Admin 页面与外壳（`pages/AdminPage.tsx`、`pages/admin/`、`components/layouts/`）只用 `admin-*` 令牌；`components/ui/` 与 `components/common/` 只用契约角色（`surface` `ink` `accent` `line`…），不得出现 `portal-*` / `admin-*` 工具类或表面专属类
7. `data-surface` 只允许在 `app/router.tsx`、`pages/PortalPage.tsx`、`components/layouts/AppShell.tsx` 声明

## 2 · 视觉

- 界面中性，颜色来自内容：背景、面板、边框、文字都用中性色，彩色只给内容、主操作和状态
- 层次靠亮度台阶 + 1px 边框；Admin 卡片最多 `shadow-admin-card`，Portal 卡片用 `shadow-portal-card`；明显阴影只给浮层（`shadow-admin-float` / `shadow-portal-float`）
- 两个表面各自成体系：
  - **Admin**（工作台）：Inter 界面 / Space Grotesk 标题 / JetBrains Mono 数字；圆角 4 / 6 / 8 / 10px；`duration-fast/base/slow/reveal` 120 / 180 / 240 / 320ms；冷灰台阶 + 功能主色
  - **Portal**（门户）：Fraunces 编辑体标题（`font-editorial`，契约 `font-display` 同源）/ Inter 正文 / JetBrains Mono 数字；圆角 6 / 10 / 16 / 24px（`rounded-sm/md/lg/xl` 在 Portal 作用域解析）；纸面色 + 品牌色 + 高亮色；140 / 220 / 420 / 640ms 的揭示节奏
- 数字一律 `tabular-nums`
- 视觉方向由表面令牌与布局决定，不继承任何组件库的默认外观；共享原语在 Portal / Admin 下自动换肤（品牌色、圆角、标题字体、阴影由契约绑定决定）
- 验收：灰度截图主次可分；遮住主色后界面仍完整；Portal 与 Admin 截图并排时能一眼看出是两种设计语言

## 3 · 动效

- 动效是 UX → UI 之后的第三层责任：反馈（100ms 内回应）/ 连续（不硬切）/ 编排（每屏最多一个编排时刻）
- 时长、缓动、距离、stagger 是契约令牌，按表面绑定：Admin 120 / 180 / 240 / 320ms、stagger 40ms、distance 6px；Portal 140 / 220 / 420 / 640ms、stagger 70ms、distance 10px；曲线 `ease-enter` / `ease-exit`
- 只动画 `opacity` 和 `transform`（另有颜色过渡、`clip-path`、disclosure 行高）；不做循环装饰动画
- 路由切换、主题 / 明暗切换、Admin 视图切换用 View Transitions（`lib/motion.ts` 的 `startViewTransition` / `withViewTransition`），只做交叉淡化，不做整页位移；不支持或减弱动效时直接切换
- 浮层（Dialog / DropdownMenu / UndoNotice）用 `data-state="open | closed"` + `@starting-style` 做可中断的进出场，关闭后保持挂载到退场结束（`hooks/usePresence`）
- 列表增删 / 重排用 FLIP（`hooks/useFlip`）；Accordion 用 grid 行高过渡 + `inert`；数字变化用 `hooks/useAnimatedNumber` 补间
- Portal 首屏用 `animate-reveal` / `animate-reveal-clip` + `stagger-1..6`；分区用滚动驱动的 `reveal-view` / `reveal-view-late`；阅读进度用 `scroll-progress`（`scroll()` 时间线，不监听 scroll 事件）
- 遵守减弱动效：`prefers-reduced-motion` 或 `html[data-motion='reduced']`（`ThemeSwitcher` 的动效分段写入 `ui-motion`）——去掉位移、滚动时间线与长过渡，内容落到终态可见，View Transition 瞬间完成

## 4 · 主题与令牌

实现 UI 前必读：规范 [docs/reference/design-system.md](docs/reference/design-system.md)（令牌契约、配色约束、组件与交互），本项目色值 [docs/reference/themes.md](docs/reference/themes.md)。

1. 令牌分三层，只在 `src/styles/` 维护：
   - **地基** `foundation.css`：字体栈、缓动原语、圆角档位清空、`@theme inline` 语义映射；不含任何语义颜色值，也不含时长（时长按表面绑定）
   - **表面语义** `admin.css`（Admin 工作台：`canvas` `surface` `sidebar` `well` `chart-*`…）与 `portal.css`（Portal 门户：`paper` `card` `inset` `brand` `highlight`…）；两套词表与取值都不同，不得互相复制
   - **契约绑定**：`admin.css` 在 `:root` 把 `--canvas` `--ink` `--accent` `--surface-display-font` `--surface-radius-*` 以及动效契约（`--duration-*` `--stagger` `--motion-distance` `--ease-enter` `--ease-exit`）绑定到 Admin 令牌 / 地基原语；`portal.css` 在 `[data-surface='portal']` 改绑到 Portal 令牌。共享原语只消费契约角色
   - `animations.css` 只注册被源码实际使用的 `--animate-*`（死令牌会被 `check:ui` 拦截）
2. 本项目三套主题：`studio-slate`（默认）/ `warm-editorial` / `nordic-emerald`，挂在 `html[data-theme]`；同一 id 在 Portal 与 Admin 各自有一套独立配色
3. 主题与明暗是独立维度：暗色只由 `html.dark` 切换；每套主题在每个表面都必须有浅色、暗色两组完整值；不存在「暗色主题」
4. 颜色令牌按语义角色命名，不绑定组件库；各表面词表见 `docs/reference/themes.md` §2
5. 组件只用语义类：Portal 文件用 `bg-portal-paper` `text-portal-ink` `border-portal-rule` `shadow-portal-card` 等；Admin 文件用 `bg-admin-surface` `text-admin-ink` `border-admin-line` `shadow-admin-card` 等；共享原语用契约类（`bg-surface` `text-ink-muted` `border-line`）。禁止字面量颜色与调色板类（`bg-gray-900` `text-white`）；缺颜色先在对应表面文件加令牌
6. 主色 / 品牌色只给主操作和聚焦 / 选中指示，每屏最多一个实心主按钮；背景、表面、边框、文字都用中性色
7. 悬停等状态走显式令牌（`accent-hover` / `subtle` / `selected` / `portal-wash`），不用透明度凑（`hover:bg-accent/90`）
8. 页面底色就是纯 `canvas` / 纯 `portal-paper`；不加全屏光斑、暗角、噪点、网格。`portal-halo` 只允许出现在 Portal 首屏；`glass-bar` 只用于 Admin 粘性顶栏
9. 修改主题：同步改 `src/styles/admin.css` 与 `src/styles/portal.css`、`docs/reference/themes.md`、`src/constants/theme.ts` 的 `THEMES[].preview`（`portal` 与 `admin` 各自一套）；新增主题时同步 `types/theme.ts` 与 `index.html` 的 `validThemes`。改完运行 `npm run check:themes` 与 `npm run check:ui`（`build` 均已前置）校验

## 5 · 文档

采用意图式结构，总索引见 [docs/README.md](docs/README.md)：

- `docs/guides/`：怎么做事，文件名 `NN-xxx.md` 编号递增，结尾必须有「验证方法」
- `docs/reference/`：查事实（架构、设计系统、主题、当前状态）；分层或边界变化时同步 `architecture.md`，改主题时同步 `themes.md`，阶段变化时更新 `current-state.md`
- `docs/decisions/`：有取舍的拍板结论，`NNNN-kebab-case.md` 四段式（背景 / 决定 / 后果 / 备选方案），编号永不复用
- 新文档按意图入位，并登记到对应目录 README 与 `docs/README.md`
- 不记录开发流水账，不建 `notes/`、`misc/`、`temp/` 之类的杂物目录；可选目录（如 `research/`、`adjustments/`）第一次有真实内容时再建，不预建空目录

检查清单：

- [ ] 新文档放对目录并登记索引，相对链接无死链
- [ ] 分层 / 主题 / 状态变化已同步到对应的 `docs/reference/` 文档
- [ ] 没有凭证、个人数据或临时文件进入 `docs/`

## 6 · 其他

- 不为一次性需求抽象
- 注释写原因，不复述代码
- 提交信息：`type(scope): 摘要`（chore / feat / fix / refactor / style / test / docs）
