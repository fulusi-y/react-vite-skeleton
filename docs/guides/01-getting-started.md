# 01 · 从骨架落地新项目

这篇帮你把当前骨架复制成一个可运行的新项目，并换成自己的项目身份、页面与主题。

## 1. 复制骨架

```bash
node scripts/scaffold.mjs <目标目录> --name "<项目名>" --description "<一句话描述>"
cd <目标目录>
npm install
npm run dev
```

`scaffold.mjs` 会排除 `node_modules/`、`dist/`、`.git/` 等运行产物，带走 `package-lock.json`，并自动改写 `package.json` 的 `name`、`index.html` 的 `<title>` 与 `<meta name="description">`、`src/constants/site.ts` 的 `name` / `description`。

启动后先确认两个示例页面可用：

- `/` Portal 门户：首屏 H1 与只读令牌标本、`#surfaces` 双页面范式与同一主题的两种表面对比、`#themes` 内联切换三套主题 × 明暗与动效偏好、`#motion` 动效语法与 FLIP 重排演示、`#system` 规范检视台（三层令牌叠栈与守护规则）、`#faq` 常见问题；页头有分区导航与阅读进度，滚动时各分区依次揭示；「进入管理端」进入 `/admin`。
- `/admin` Admin 管理端：侧栏在「概览 / 项目 / 活动 / 设置」间切换，点击项目名打开详情（返回时焦点回到原行）；项目可搜索、筛选、新建、编辑、归档、撤销删除；侧栏底部「外观」或设置视图可切换主题与动效偏好、重置示例数据。

## 2. 替换项目身份

检查并补齐以下位置（`scaffold` 会改写 `package.json` 的 `name`、`index.html` 标题与描述、`site.ts` 的 `name` / `description`，其余按需补齐）：

| 位置 | 改什么 |
| --- | --- |
| `package.json` | `name` |
| `index.html` | `<title>`、`<meta name="description">`、`<html lang>`、favicon |
| `src/constants/site.ts` | `SITE.name` / `description` / `version` |
| `docs/reference/current-state.md` | 改成你的项目阶段、验证记录与已知限制 |

## 3. 替换示例页面与路由

- 删除 `src/pages/portal/` 与 `src/pages/admin/` 示例目录，替换 `src/pages/PortalPage.tsx` 与 `src/pages/AdminPage.tsx`。
- 在 `src/app/router.tsx` 注册真实页面；保留 `RootLayout` 的 skip-link、hash 滚动与 PUSH / POP 焦点规则；需要管理端外壳时复用 `components/layouts/AppShell.tsx`。每个表面根节点保留 `data-surface="portal"` / `data-surface="admin"`，共享原语的换肤依赖它；新增需要声明 `data-surface` 的文件时同步 `scripts/check-ui.mjs` 的白名单。
- 页面只使用自己表面的令牌类（Portal 用 `portal-*`，Admin 用 `admin-*`）；只有 `components/ui` `components/common` 写契约角色类，由 `check:ui` 强制。需要新的视觉能力时先给对应表面加令牌，不要跨表面借用。
- 每个页面用 `useDocumentMeta` 声明 title / description / robots；Admin 默认 `noindex, nofollow`。`index.html` 的静态 title / description 保持为对外首页的默认值。
- 保留 `components/`、`hooks/`、`stores/`、`styles/` 与主题系统，除非你明确要替换它们。动效层同理：`lib/motion.ts`（View Transition）、`usePresence` / `useFlip` / `useAnimatedNumber` / `useScrollSpy`、`animations.css` 的进出场与减弱动效规则；新页面的动效按 [design-system.md](../reference/design-system.md) §8 与 [decisions/0003](../decisions/0003-motion-and-choreography.md) 走令牌与机制，不写死毫秒或 `transition-all`。
- 替换后全局搜索 `PortalPage`、`AdminPage`、`pages/portal`、`pages/admin`、`Skeleton`，清理残留引用与示例文案；迁移示例目录后同步 `scripts/check-ui.mjs` 的任意值白名单路径。

## 4. 换主题（可选）

1. 按 [themes.md](../reference/themes.md) §1 的方法，分别为 Portal 与 Admin 从产品场景推导浅色 / 暗色两组值（两个表面的值必须分叉，见 §10）。
2. 同步以下位置：
   - `src/styles/admin.css` 与 `src/styles/portal.css`（`foundation.css` 只放字体栈 / 曲线 / 时长，不放语义色）
   - `docs/reference/themes.md`（§4–§7 色值表、§8 结构令牌、§9 预览色板）
   - `src/constants/theme.ts` 的 `THEMES`（`preview.portal` / `preview.admin` 各自对齐对应表面的 `paper/card/inset/brand-ink/rule` 与 `canvas/surface/well/accent-text/line`）
   - 若新增主题 id：`src/types/theme.ts` 与 `index.html` 的 `validThemes`
3. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 已前置），再到 Portal「主题」区与 Admin「外观」Dialog 里实时确认两端的配色与预览色板。

主题规范、允许配对矩阵与例外登记见 [design-system.md](../reference/design-system.md)。

## 5. 开始写业务

- 分层、依赖方向与扩展步骤见 [architecture.md](../reference/architecture.md) 与 [AGENTS.md](../../AGENTS.md)。
- 页面放 `pages/`，业务模块垂直切片放 `features/<模块>/`，取数走 `hooks/`。
- 分层或边界变化时同步更新 `docs/reference/architecture.md`；重要取舍写到 `docs/decisions/`（见 [decisions/README.md](../decisions/README.md)）。

## 6. 补充项目文档

- 操作步骤放 `docs/guides/`（`NN-xxx.md`，结尾写验证方法）。
- 架构、设计系统、主题与现状更新到 `docs/reference/`，并更新 [reference/README.md](../reference/README.md)。
- 有取舍的拍板结论放 `docs/decisions/NNNN-*.md` 并登记到 [decisions/README.md](../decisions/README.md)。
- 总索引 [docs/README.md](../README.md) 同步更新；不记录开发流水账，不建 `notes/`、`misc/`、`temp/`。

## 验证方法

- [ ] `npm run build` 通过（`check:themes` + `check:ui` + `tsc --noEmit` + `vite build`）。
- [ ] `npm run dev` 打开后，`/` 与 `/admin` 正常渲染；若保留主题系统，Portal「主题」区与 Admin「外观」Dialog 都能切换三套主题 × 明暗且无控制台报错。
- [ ] 320px 宽度下两页无横向溢出；`/admin` 的筛选分段与外观 Dialog 不溢出；删除后撤销条可键盘到达并撤销。
- [ ] 若保留动效层：开启减弱动效（主题面板里切到「减弱」或系统 `prefers-reduced-motion`）后无位移 / 滚动揭示 / 数字补间，浮层立即卸载，页面内容完整可见。
- [ ] 改过主题时 `npm run check:themes` 与 `npm run check:ui` 均通过（两个表面 × 三套主题 × 浅/暗，12 组）。
- [ ] 全局搜索不到残留的 `PortalPage` / `AdminPage` / `pages/portal` / `pages/admin` / `Skeleton` / 示例项目文案（保留骨架自带文档索引时按需清理）。
- [ ] `docs/reference/current-state.md` 已更新为你的项目状态，文档索引无死链。
