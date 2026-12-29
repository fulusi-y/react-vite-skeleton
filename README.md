# React Vite Skeleton

React 19 · TypeScript 7 · Vite 8 · react-router 8 · zustand 5 · Tailwind CSS v4 · lucide-react 的前端骨架。

**不绑定任何第三方 UI 组件库**（已移除 shadcn/ui 及其变量契约）。Portal 门户与 Admin 管理端各自拥有独立的表面令牌层（颜色、字体、圆角、动效），三套主题 × 明暗开箱即用；共享原语只消费契约角色，按 `data-surface` 自动换肤，视觉方向既不被组件库锁死，也不被另一端的语言绑住。

## 结构

```
src/
├── main.tsx        入口
├── app/            App · router · providers · ThemeProvider · MotionProvider
├── assets/         静态资源
├── pages/          路由页面：PortalPage（/ 门户，局部件在 pages/portal/）· AdminPage（/admin 管理端，局部件与示例数据在 pages/admin/），落地后整体替换
├── features/       业务功能模块，垂直切片
├── components/
│   ├── ui/         基础原子组件（Button · Input / Textarea / Select · SearchField · Badge · Dialog · DropdownMenu · SegmentedControl · Accordion）
│   ├── common/     通用组合组件（ThemeSwitcher · BrandMark · ErrorBoundary）
│   └── layouts/    应用外壳（AppShell）
├── hooks/          全局共享 hooks（useTheme · useMotion · useDocumentMeta · usePresence · useFlip · useAnimatedNumber · useScrollSpy）
├── stores/         zustand 状态（uiStore：theme / mode / motion）
├── lib/            第三方库封装与基础设施（cn · storage · motion）
├── utils/          纯通用工具函数（format）
├── constants/      站点级静态常量（site · theme）
├── data/           模拟数据与静态业务数据
├── types/          全局共享类型
└── styles/         index · foundation · admin · portal · base · effect · animations
```

文档索引见 [docs/README.md](./docs/README.md)（`guides/` 怎么做事 · `reference/` 查事实 · `decisions/` 为什么），开发约束见 [AGENTS.md](./AGENTS.md)。

## 视觉

- [docs/reference/design-system.md](./docs/reference/design-system.md)：三层令牌体系、双表面词汇与配对约束、动效与连续性规则、组件与交互规范（与业务无关）
- [docs/reference/themes.md](./docs/reference/themes.md)：主题推导方法 + Portal / Admin 各自的浅色 / 暗色值、结构令牌与预览色板
- 双页面范式：`/` 是 Portal 门户（Persuade，独立吸顶页头 + 分区导航与阅读进度 + 编辑式分区 + 滚动揭示 + 内联主题切换 + FLIP 动效演示 + FAQ），`/admin` 是 Admin 管理端（Operate，`AppShell` 侧栏工作台 + 概览 / 项目 / 活动 / 设置四个视图 + 项目详情 + 示例项目 CRUD / 撤销）；两端各有独立令牌层（Portal `portal-*` 编辑式语言 / Admin `admin-*` 工作台语言），共享的 `components/ui` 原语只写契约角色（`bg-surface` `rounded-md` `font-display`…），由 `data-surface` 决定皮肤与动效节奏
- 动效是独立第三层（UX → UI → Motion）：路由 / 视图 / 主题切换走 View Transition 交叉淡化，浮层与撤销条用 `@starting-style` + 保活退场，列表增删重排用 FLIP，滚动揭示与阅读进度只出现在 Portal，Admin 只做反馈与空间连续；动效偏好（跟随系统 / 减弱）在主题切换面板内可切换，并遵守系统 `prefers-reduced-motion`
- 主题实时预览：运行后在 Portal 首页「主题」区直接切换，或在 Admin 侧栏底部「外观」/「设置」视图打开外观设置，切换三套主题 × 明暗

## 开发

```bash
npm install
npm run dev           # 开发
npm run build         # 主题校验 + 设计系统护栏 + 类型检查 + 生产构建
npm run preview       # 预览产物
npm run typecheck     # 仅类型检查
npm run check:themes  # 校验两个表面 × 三套主题的色值在 CSS / 文档 / 预览色板 / 防闪烁脚本间一致
npm run check:ui      # 校验 912 组对比度、表面分叉（含动效契约）、契约绑定、死动画令牌与源码守卫（跨表面混用 / 裸值 / 任意值 / 局部令牌 / 重复原语）
```

需要 Node ≥ 22.22（react-router 8 的 engines 要求）。

## 落地新项目

一条命令完成复制与身份替换（排除运行产物，带走 lock）：

```bash
node scripts/scaffold.mjs <目标目录> --name "<项目名>" --description "<一句话描述>"
```

然后在目标目录执行 `npm install && npm run dev`。手动替换项目身份、替换示例页面、换主题与整理项目文档的完整步骤见 [docs/guides/01-getting-started.md](./docs/guides/01-getting-started.md)。

## License

MIT
