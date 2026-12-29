# 设计系统

通用的视觉与交互规范，与业务无关，也不绑定任何 UI 组件库。本项目把语义令牌拆成 **Portal** 与 **Admin** 两个表面层：共享地基原语与组件行为，颜色词表、标题字体、圆角、阴影与动效预算各自独立。主题实例见 [themes.md](./themes.md)；实时预览可在 Portal 首页「主题」区直接切换，或在 Admin 管理端通过侧栏「外观」入口打开外观设置。

## 1 · 原则

1. **区域各司其职**：页面底色、侧栏、卡片、凹槽、浮层各有独立色值，靠亮度台阶 + 1px 边框区分，不靠彩色
2. **主色只做点睛**：主色只给主操作和聚焦 / 选中指示；背景、表面、边框、文字都用中性色
3. **禁止单色混染**：不得把一个色相的深浅、透明度、发光铺满整页来充当层次
4. **背景安静**：页面底色是纯色 `canvas` / `portal-paper`，不加全屏光斑、暗角、噪点、网格
5. **颜色来自内容**：图片、图标、数据可视化可以是彩色，界面框架本身保持中性
6. **不继承组件库外观**：所有基础组件从本文的令牌与规格出发自建，`components/ui/` 不引入第三方 UI 库
7. **表面各有语言**：Portal 与 Admin 不共用一套语义令牌；共享原语保留同一套交互与无障碍行为，外观由所在表面的契约绑定决定

## 2 · 主题、明暗与表面

三个独立维度：

| 维度 | 决定什么 | 取值 |
| --- | --- | --- |
| 主题 `data-theme` | 中性色温、品牌 / 主色色相、状态色；同一 id 在两个表面各有一套配色 | `studio-slate`（默认）/ `warm-editorial` / `nordic-emerald` |
| 明暗 `.dark` | 只决定亮度方向 | `light` / `dark` / `system`（默认 `system`） |
| 表面 `data-surface` | 使用哪套语义令牌层与视觉语言（颜色词表、标题字体、圆角、阴影、动效预算） | `portal`（门户）/ `admin`（工作台，未声明时的默认表面） |
| 动效 `data-motion` | 是否减弱动效（去掉位移、滚动揭示与长过渡） | 未声明（跟随系统 `prefers-reduced-motion`）/ `reduced`（显式减弱） |

```html
<html data-theme="studio-slate" class="dark">
  <div data-surface="portal">…</div>
</html>
```

规则：

1. 每个表面 × 每套主题都必须同时给出浅色和暗色两组完整色值；没有「只有暗色」或「只有浅色」的主题
2. 切换明暗时气质不变：主色色相偏差 ≤ 10°，中性色色温不变，只调亮度和饱和度满足对比度
3. 切换主题时明暗与表面不变；主题与明暗分开存储（`ui-theme`、`ui-mode`）；动效偏好独立存储（`ui-motion`：`system` / `reduced`）
4. 暗色不是一套主题：禁止定义 `dark` 主题，禁止用 CSS `filter: invert()` 生成暗色
5. 组件不写 `dark:` 颜色变体，颜色全部来自已切换的变量；只有非颜色差异才用 `dark:`（如卡片阴影 `shadow-admin-card dark:shadow-admin-top`）
6. 需要知道当前实际明暗（如主题缩略预览）时读 `useTheme().resolvedMode`；主题切换器按所在表面传 `surface`（`portal` / `admin`）取对应预览色板
7. **表面不可混用**：Portal 页面只用 `portal-*`，Admin 页面只用 `admin-*`；共享原语只消费契约角色，由表面绑定决定外观

样式文件职责（全部在 `src/styles/`）：

| 文件 | 职责 |
| --- | --- |
| `index.css` | 唯一入口：`@import 'tailwindcss'` 引入其余 6 个文件，声明 `@custom-variant dark` |
| `foundation.css` | 共享地基：字体栈、缓动原语、`@theme inline` 语义映射（契约 + Portal + Admin 工具类）；不含语义颜色值，也不含时长 |
| `admin.css` | Admin 表面令牌（`--admin-*`）、主题 × 明暗色值、`:root` 契约绑定（Admin 是默认表面，含动效契约） |
| `portal.css` | Portal 表面令牌（`--portal-*`）、主题 × 明暗色值、`[data-surface='portal']` 契约改绑（含动效契约改绑） |
| `base.css` | Preflight 之上的全局默认值：`color-scheme`、body 排版与 `caret-color`、选区、全局 `:focus-visible` 焦点环、占位符、原生 `option/optgroup` 配色、全局细滚动条、暗色 `0.006em` 字距微调、非减弱动效下的平滑滚动 |
| `effect.css` | 特殊视觉效果工具类：`portal-halo`（Portal 首屏纸面光晕）、`glass-bar`（Admin 粘性顶栏毛玻璃） |
| `animations.css` | `@theme` 动画注册（`animate-reveal` / `animate-reveal-clip`）与 `@keyframes`、`duration-fast/base/slow` / `ease-enter` / `stagger-1..6` 工具、滚动揭示 `reveal-view*`、`scroll-progress`、disclosure 行高、浮层进出场（`overlay-*` / `menu-surface` / `toast-surface`）、`::view-transition-*` 与减弱动效规则 |

```css
/* foundation.css：地基 + 映射 */
@theme { --color-*: initial; --font-sans: var(--stack-sans); … }
@theme inline {
  --color-canvas: var(--canvas); …              /* 契约角色：值由表面绑定 */
  --color-portal-paper: var(--portal-paper); …  /* Portal 专属工具类 */
  --color-admin-canvas: var(--admin-canvas); …  /* Admin 专属工具类 */
  --font-display: var(--surface-display-font);
  --radius-md: var(--surface-radius-md);
  …
}
/* admin.css：:root 契约绑定 + 3 主题 × 浅/暗（--admin-*） */
/* portal.css：[data-surface='portal'] 契约改绑 + 3 主题 × 浅/暗（--portal-*） */
```

## 3 · 令牌体系

**三层架构**：

1. **地基原语**（`foundation.css`）：字体栈 `--stack-*`、缓动曲线、Tailwind 默认间距 / 断点；清空默认调色板。不含任何语义颜色值与时长。
2. **表面语义令牌**（`admin.css` / `portal.css`）：每个表面一套独立词表与取值，互不复制；各自按 `html[data-theme]` × `html.dark` 给出完整值。新增颜色先判断属于哪个表面，再改对应文件。
3. **契约角色**（绑定在 `admin.css` 的 `:root` 与 `portal.css` 的 `[data-surface='portal']`）：`--canvas` `--surface` `--ink` `--accent` `--line` `--focus` `--soft-mix` `--elevation-*` `--surface-display-font` `--surface-radius-*` 以及动效契约 `--duration-fast/base/slow/reveal` `--stagger` `--motion-distance` `--ease-enter` `--ease-exit`。`components/ui` 与 `components/common` 只消费契约角色，因此同一个 Button / Dialog 在 Portal 与 Admin 下保留同一套键盘与焦点行为、自动换成所在表面的皮肤（品牌色、圆角、标题字体、阴影、动效节奏）。

`@theme inline` 把契约角色映射为共享工具类（`bg-surface` `text-ink` `rounded-md` `font-display` `shadow-card`），把表面令牌映射为带前缀的工具类（`bg-admin-surface` `bg-portal-paper` `text-portal-display` `shadow-portal-card`…）。组件与页面禁止写局部 `--token`，也不允许按主题 id 写分支。

**Admin 词表（`admin-*`，工作台）**

| 类别 | 令牌 |
| --- | --- |
| 表面（8） | `canvas` `surface` `raised` `field` `well` `subtle` `selected` `sidebar` |
| 文字（4） | `ink` `ink-muted` `on-accent` `on-danger` |
| 线条与焦点（3） | `line` `line-strong` `focus` |
| 主色（3 + 派生） | `accent` `accent-hover` `accent-text` + `accent-soft` |
| 状态（5 + 派生） | `success` `warning` `danger` `danger-hover` `info` + `*-soft` |
| 内容与遮罩（6） | `chart-1`…`chart-5` `scrim` |
| 结构（4 + 遮罩） | `soft-mix` `elevation-card` `elevation-float` `elevation-top` |

用途：`canvas` 页面底；`surface` 卡片面板；`raised` 浮层；`field` 输入与描边按钮；`well` 凹槽；`subtle` 次按钮静止底与轻悬停；`selected` 中性悬停与选中底；`sidebar` 侧栏底（文字 / 边框复用 `ink` `line`）。

**Portal 词表（`portal-*`，门户）**

| 类别 | 令牌 |
| --- | --- |
| 表面（5） | `paper` `card` `inset` `wash` `inverse` |
| 文字（5） | `ink` `ink-soft` `on-brand` `on-inverse` `on-inverse-soft` |
| 线条与焦点（4） | `rule` `rule-strong` `inverse-rule` `focus` |
| 品牌与高亮（4 + 派生） | `brand` `brand-hover` `brand-ink` `highlight` + `brand-soft` `highlight-soft` |
| 状态（6 + 派生） | `success` `warning` `danger` `danger-hover` `info` `on-danger` + `*-soft` |
| 结构（4 + 遮罩） | `soft-mix` `elevation-card` `elevation-float` `elevation-top` |

用途：`paper` 纸面底；`card` 卡片；`inset` 凹槽与色带；`wash` 选中底 / 当前卡片；`inverse` 收尾反白带；`brand` 主操作与品牌标记；`brand-ink` 链接与品牌文字；`highlight` 眉题、序号与强调标记；`rule` 发丝线；`rule-strong` 控件与强描边。

**尺度与动效（按表面）**

| 维度 | Admin | Portal |
| --- | --- | --- |
| 界面 / 正文 | Inter（`font-sans`） | Inter（`font-sans`） |
| 标题 | Space Grotesk（契约 `font-display`） | Fraunces（`font-editorial`；契约 `font-display` 同源） |
| 数字 / 代码 | JetBrains Mono `tabular-nums` | 同左 |
| 字号 | Tailwind `text-xs`…`text-3xl` | 另有 `text-portal-display` `text-portal-title` `text-portal-lead` `text-portal-eyebrow` |
| 圆角 | 4 / 6 / 8 / 10px（`rounded-sm/md/lg/xl`） | 6 / 10 / 16 / 24px（同名 `rounded-*` 在 Portal 作用域解析为这四档） |
| 阴影 | `shadow-admin-card` / `shadow-admin-float` / `shadow-admin-top` | `shadow-portal-card` / `shadow-portal-float` / `shadow-portal-top` |
| 动效 | `duration-fast/base/slow/reveal` 120 / 180 / 240 / 320ms、`stagger` 40ms、`motion-distance` 6px；`animate-reveal` 等 Portal 专属揭示不在 Admin 使用 | `duration-fast/base/slow/reveal` 140 / 220 / 420 / 640ms、`stagger` 70ms、`motion-distance` 10px；`animate-reveal` / `animate-reveal-clip`（640ms，`ease-editorial`） |
| 间距与容器 | Tailwind 默认 4px 尺度；内容容器 `max-w-6xl` + `px-4 sm:px-6 lg:px-8`；侧栏 `w-60` | Tailwind 默认 4px 尺度；内容容器 `max-w-6xl`；编辑式大留白（`py-16`…`py-28`）；正文行长 `max-w-xl` |
| 控件高度 | Button `sm` 32 / `md` 36 / `lg` 40 / `icon` 32；Input / Select 36；Textarea 80；Segmented 选项 32 | 共享原语同内核；Portal CTA 用 `size="lg"` 并可在页面加 `h-12 rounded-xl` |
| 层级 | 固定阶梯：`z-0` 分段指示块 → `z-10` 分段选项 → `z-20` 吸顶顶栏 → `z-40` 撤销提示条 → `z-50` Dialog / DropdownMenu / skip-link | 同左（不写任意 `z-[…]`） |
| 断点 | Tailwind 默认 `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280 | 同左 |

**静态层（`@theme`，与主题无关）**：字体栈（Inter / Space Grotesk / JetBrains Mono / Fraunces）、圆角档位清空、缓动原语（`ease-out-expo` / `ease-spring` / `ease-editorial`）。时长、stagger、距离与 `ease-enter` / `ease-exit` 不在静态层，而是按表面绑定在契约里。

**动效契约（按表面绑定）**

| 契约令牌 | Admin | Portal | 用途 |
| --- | --- | --- | --- |
| `--duration-fast` | 120ms | 140ms | 悬停 / 颜色过渡、菜单进出场 |
| `--duration-base` | 180ms | 220ms | 浮层、Accordion、FLIP、数字补间 |
| `--duration-slow` | 240ms | 420ms | View Transition 交叉淡化 |
| `--duration-reveal` | 320ms | 640ms | `animate-reveal` / `animate-reveal-clip` |
| `--stagger` | 40ms | 70ms | `stagger-1..6` 分段揭示延迟 |
| `--motion-distance` | 6px | 10px | 浮层位移与列表新项上移距离 |
| `--ease-enter` | `ease-out-expo` | `ease-editorial` | 入场与状态切换 |
| `--ease-exit` | `ease-out-expo` | `ease-out-expo` | 退场 |

**调色板清空**：`@theme { --color-*: initial; }` 移除了 Tailwind 默认色板（`bg-gray-900`、`text-white` 之类不会生成）；缺颜色先在对应表面加令牌，不要在组件里写 `bg-[#xxxxxx]`。

## 4 · 主题配色约束

**Admin（工作台）**

- 中性色：OKLCH 色度 C ≤ 0.03；浅色 `surface` 最亮、`canvas` 略暗、`selected` 最暗；暗色反过来。浅色 `canvas` ≠ 纯白，暗色 `canvas` ≠ 纯黑
- 主色：C ≥ 0.12，一套主题一个主色；`on-accent` 在 `accent` / `accent-hover` 上 ≥ 4.5:1；`accent-text` 在 8 个表面上 ≥ 4.5:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1
- 状态色：与主色色相差 ≥ 20°，冲突时改状态色；`on-danger` 浅色白字、暗色画布深字

**Portal（门户）**

- 中性色是纸面色系（paper / card / inset / wash），OKLCH 色度 C ≤ 0.03；浅色 `paper` ≠ 纯白、暗色 `paper` ≠ 纯黑；暗色下 `inverse` 翻成浅纸色 + 深字
- 品牌色 `brand` 只给主操作与品牌标记；`brand-ink` 用于链接与品牌文字，`highlight` 用于眉题 / 序号 / 强调；`on-brand` 在 `brand` / `brand-hover` 上 ≥ 4.5:1
- 文字 `ink` / `ink-soft`、`brand-ink`、`highlight` 与状态色在 `paper` `card` `inset` `wash` 上全部 ≥ 4.5:1
- 软底徽标只允许叠在 `paper` / `card` 上（`wash` 上会跌破 4.5:1）
- `on-inverse` / `on-inverse-soft` 在 `inverse` 上 ≥ 4.5:1；`rule-strong` 在 `paper` `card` `inset` 上 ≥ 3:1；`focus` 在 `paper` / `card` 上 ≥ 3:1

**允许配对矩阵**（`npm run check:ui` 逐组校验；`*-soft` 为各表面 `soft-mix` 混合后的等效色）

| 前景 / 边界 | 表面 | 允许叠加的表面 | 最低对比 |
| --- | --- | --- | --- |
| `ink` / `ink-muted` 纯文字 | Admin | 全部 8 个表面（含 `selected` / `sidebar`） | 4.5:1 |
| `accent-text` / 状态色纯文字 | Admin | 全部 8 个表面 | 4.5:1 |
| `text-*-soft` 对应状态色（Badge） | Admin | 仅 `surface` `canvas` `raised` `field` `well` `subtle`；禁止 `selected` / `sidebar` | 4.5:1 |
| `line-strong` 控件 / 描边按钮边界 | Admin | `canvas` `surface` `raised` `field` `well` | 3:1 |
| `ink` / `ink-soft` / `brand-ink` / `highlight` / 状态色纯文字 | Portal | `paper` `card` `inset` `wash` | 4.5:1 |
| `text-*-soft` 对应状态色 / 品牌 / 高亮 | Portal | 仅 `paper` `card` | 4.5:1 |
| `rule-strong` 控件 / 描边边界 | Portal | `paper` `card` `inset` | 3:1 |
| `on-inverse` / `on-inverse-soft` | Portal | 仅 `inverse` | 4.5:1 |
| `focus` 焦点环 | Admin / Portal | Admin `canvas` `surface`；Portal `paper` `card` | 3:1 |
| `on-accent` / `on-brand` / `on-danger` | Admin / Portal | 仅对应实底与悬停实底 | 4.5:1 |

## 5 · 层次

- 层次 = 亮度台阶 + 1px 边框；Admin 卡片 `shadow-admin-card dark:shadow-admin-top`；Portal 卡片 `shadow-portal-card dark:shadow-portal-top`
- 明显阴影只给浮层：Admin `shadow-admin-float`；Portal `shadow-portal-float`；共享原语用契约 `shadow-float`（随表面绑定）
- Portal 首屏可加 `portal-halo`（`effect.css`）：品牌色 10% 与高亮色 9% 的径向渐变，高度 ≤ 480px，底部渐隐到纸面。只允许出现在 Portal 首屏，Admin 与 Portal 内容区不加
- 毛玻璃 `glass-bar` 只用于 Admin 粘性顶栏（`--admin-canvas` 84% + 12px 模糊）；Portal 页头用纯 `portal-paper` + 1px `portal-rule`

## 6 · 组件

`components/ui/` 的基础组件按本表实现与校正；只消费契约角色（`surface` `ink` `accent` `line` `focus` `rounded-*` `font-display` `shadow-*`），因此同一组件在 Portal 与 Admin 下自动换肤：圆角由契约 `rounded-md` 解析（Admin 6px / Portal 10px），主色由 `accent` 解析（Admin 主色 / Portal 品牌色），标题字体由 `font-display` 解析（Space Grotesk / Fraunces）。Button、表单控件、SearchField、Badge、Dialog、DropdownMenu、SegmentedControl、Accordion 为已落地参照实现；Underline Tabs 保留为规格，出现真实需求再补组件。Portal 页面可在共享原语上追加标准类覆盖几何（如 CTA 加 `h-12 rounded-xl`）。

| 组件 | 规格 |
| --- | --- |
| Button | `components/ui/Button.tsx`。高 32 / 36 / 40px（`sm` / `md` / `lg`）与 32×32 图标按钮（`icon`：`size-8 p-0`），圆角由契约 `rounded-md` 决定（Admin 6px / Portal 10px），`font-medium`，图标 16px，`active:scale-[0.98]`。变体：`primary` = `bg-accent text-on-accent hover:bg-accent-hover`；`secondary` = `bg-subtle text-ink hover:bg-selected`；`outline` = `border-line-strong bg-field text-ink hover:bg-selected`；`ghost` = `text-ink hover:bg-selected`；`danger` = `bg-danger text-on-danger hover:bg-danger-hover`。`loading` 时在内容前渲染 `LoaderCircle` + `animate-spin` 并禁用。外观由导出的 `buttonClassName({ variant, size, className })` 统一生成，`DropdownMenuTrigger` 等触发器直接复用 |
| Input / Textarea / Select | `components/ui/` 下三个文件共用 `fieldStyles.ts` 的 `fieldClassName({ invalid, className })`。Input / Select 高 36px，Textarea `min-h-20`（80px）可纵向拉伸，圆角由契约 `rounded-md` 决定，`bg-field border-line-strong text-base text-ink`（**16px，防止 iOS / iPadOS Safari 聚焦时自动放大页面；不要降回 `text-sm`**），占位符 `text-ink-muted`；悬停（未聚焦、未禁用）`border-ink-muted`；聚焦 `border-focus` + 3px `color-mix(in oklch, var(--focus) 20%, transparent)` 光圈并去掉 outline；`invalid`（或透传的 `aria-invalid`）切到 `border-danger` + 3px `danger-soft`（按 `--soft-mix`）光圈，保留 `grammar` / `spelling` 语义；禁用 `opacity-50` 且不响应悬停。Select 外层 `relative` 容器由 `className` 控宽，原生 `select` 加 `appearance-none pr-9`，右侧 `ChevronDown` 不接收指针、随禁用变淡 |
| SearchField | `components/ui/SearchField.tsx`，基于 Input 的受控搜索框：左侧 `Search` 图标，`type="search"` 并隐藏 WebKit 自带清除叉；有值时右侧出现清除按钮（`hover:bg-selected`），点击清空并触发 `onClear`、把焦点还给输入框；`aria-label` 必填，`className` 控外层宽度 |
| Badge | 高 20px，圆角 4px，12px 字，`inline-flex`；`tone`：`neutral` = `bg-well text-ink-muted`，`accent` / `success` / `warning` / `danger` / `info` = `bg-X-soft text-X`；`dot` 在文字左侧加 6px 圆点（`bg-current`） |
| Dialog | `components/ui/Dialog.tsx`。受控 `open` / `onOpenChange`，portal 到 `body`。遮罩 `fixed inset-0 z-50 bg-scrim backdrop-blur-sm overlay-backdrop`；面板 `w-full rounded-xl border border-line bg-raised shadow-float overlay-panel`、`max-h-[min(86dvh,52rem)]`，宽度 `sm` `max-w-sm` / `md` `max-w-lg` / `lg` `max-w-2xl`；头部 = 中性图标块 + 标题 + 可选说明 + 右上 ghost 图标关闭键，中部可滚动（`overscroll-contain`），`footer` 由 1px 分隔线隔开。进出场用 `data-state="open \| closed"`：入场由 `@starting-style` 过渡，关闭后保持挂载到退场结束（`usePresence` 读 `--duration-base`），期间 `inert` 并忽略遮罩点击；减弱动效时立即卸载。打开时锁 body 滚动（多层计数，按滚动条缺口补 `padding-right`），初始焦点依次取子元素 `autoFocus` → `[data-autofocus]` → 首个可聚焦元素 → 面板自身；Tab / Shift+Tab 圈定在面板内；Esc（`closeOnEscape`）、在遮罩上按下（`closeOnBackdrop`，仅按下目标为遮罩且阻止焦点落到 body）、关闭按钮均可关闭，关闭后焦点归还打开前元素。多个对话框叠放时只有最顶层响应 Esc / Tab |
| DropdownMenu | `components/ui/DropdownMenu.tsx`，组合式：`DropdownMenu`（`open` / `defaultOpen` / `onOpenChange`）+ `Trigger`（复用 `buttonClassName`，默认 `outline` + `sm`，`aria-haspopup="menu"` / `aria-expanded` / `aria-controls`，支持自定义 `id`）+ `Content` + `Item` + `Label` + `Separator`。面板绝对定位在根容器内：`z-50 min-w-48 rounded-lg border border-line bg-raised p-1 shadow-float menu-surface`，按 `side` / `align` 选 `origin-*` 让缩放从触发器一侧展开；进出场用 `data-state` + `@starting-style`（关闭后保持挂载到退场结束，期间 `inert`）；`align` = `start` / `end`，`side` = `bottom` / `top`（间距 6px），不做自动翻转。点击或 ↓ / ↑ 打开并聚焦首项 / 末项；↑ ↓ 循环、Home / End 跳转、Esc 关闭并归还焦点、Tab 关闭后按默认顺序移到触发器前 / 后；外部 `pointerdown` 关闭。菜单项 `role="menuitem"`、`tabIndex=-1`、高 ≥ 32px、圆角 4px、`hover` / `focus` 用 `bg-selected`，`danger` 文字 `text-danger`、悬停 `bg-danger-soft`，鼠标移入即接管焦点；支持 `icon` / `description` / `disabled` / `closeOnSelect`（默认 `true`）。在 Dialog 内打开时 Esc 先关菜单，不连带关对话框 |
| ErrorBoundary / ErrorFallback | `components/common/ErrorBoundary.tsx`。整页居中（`min-h-dvh bg-canvas`）卡片 `max-w-md rounded-xl border-line bg-surface p-6 shadow-card dark:shadow-top`；`bg-danger-soft text-danger` 图标块、错误摘要 `bg-well` 等宽块、重试（唯一实心主按钮）与复制诊断（描边按钮，2s 反馈）共用 `Button`；堆栈折叠在 `<details>`。根级捕获渲染异常，根路由 `errorElement` 捕获路由 / 懒加载异常，均输出同款诊断文本。位于表面作用域之外时按默认 Admin 表面渲染 |
| BrandMark | `components/common/BrandMark.tsx`。品牌锁定组合：`bg-accent text-on-accent rounded-md size-7` 图标块（`Layers` 16px）+ `font-display text-sm font-semibold tracking-tight` 的 `SITE.name`，可选 `version` 显示为 `bg-well` 等宽小标。只消费契约角色与 `SITE`，不新建 token：在 Portal 下自动变成品牌色 10px 圆角块 + Fraunces 字标，在 Admin 下是主色 6px 圆角块 + Space Grotesk 字标 |
| ThemeSwitcher | `components/common/ThemeSwitcher.tsx`。必须传 `surface`（`portal` / `admin`）：主题卡（`THEMES` 三选一，`aria-pressed`，预览色板来自 `THEMES[].preview[surface][resolvedMode]`，同一主题在两个表面显示不同色板）+ 明暗 `SegmentedControl`（浅色 / 暗色 / 跟随系统）+ 动效 `SegmentedControl`（跟随系统 / 减弱，写入 `ui-motion`，由 `MotionProvider` 同步到 `html[data-motion]`）；`sm` 以下隐藏明暗图标、选项 `flex-1 basis-0 px-2`，`sm` 起 `flex-none px-3`，保证 320px 不溢出。Portal「主题」区传 `surface="portal"`，Admin 外观设置 Dialog 与设置视图传 `surface="admin"` |
| Card | 圆角 10px，`bg-surface border border-line shadow-card dark:shadow-top`，内边距 16 / 20px，标题用 `font-display font-semibold` |
| Well 凹槽 | 圆角 8px，`bg-well border border-line`；代码、参数、数字用 `font-mono tabular-nums` |
| SegmentedControl | `components/ui/SegmentedControl.tsx`，泛型字符串联合：`options`（`id` / `label` / `icon?` / `title?` / `disabled?`）+ `value` + `onChange` + `ariaLabel`，可选 `className` 控容器、`optionClassName` 分给选项（如 `flex-1 basis-0 px-2 sm:flex-none sm:px-3`）。底轨 `relative inline-flex rounded-lg border border-line bg-well p-1`；指示块 `absolute top-0 left-0 z-0 rounded-md bg-surface shadow-card dark:shadow-top`，用 `getBoundingClientRect` + `ResizeObserver` 跟随选中项，下一帧才加 `transition-transform duration-base ease-enter`（只过渡 `transform`，宽高瞬时贴合）。`role="radiogroup"` + `role="radio"` + roving tabindex：Tab 只停在当前项，← → ↑ ↓ 循环切换并选中，Home / End 到首尾；`ThemeSwitcher` 的明暗切换直接使用它 |
| Accordion | `components/ui/Accordion.tsx`，`items`（`id` / `title` / `meta?` / `content`）+ `ariaLabel` + `defaultOpenId` + `allowMultiple` + `headingAs`（默认 `h3`）。容器 `overflow-hidden rounded-lg border border-line bg-surface`，项间 1px `border-line`；触发器是标题内的 button，带 `aria-expanded` / `aria-controls`，`hover:bg-subtle`、`focus-visible:bg-selected focus-visible:outline-none`（底色代替被圆角裁掉的外轮廓），右侧 `ChevronDown` 展开时旋转 180°（`transition-transform duration-fast`）；面板始终挂载，外层 `grid transition-rows` 在 `rows-collapsed`（`0fr`）与 `rows-expanded`（`1fr`）之间过渡行高，内层 `min-h-0 overflow-hidden` 并随开合切换透明度；面板 `role="region"` + `aria-labelledby`，收起时加 `inert` 移出 Tab 顺序与可访问树，展开不丢内部状态 |
| Underline Tabs | 底边 1px `line`；选中项 `text-ink` + 2px `ink` 指示条；未选中 `text-ink-muted hover:text-ink` |

约定：

- 每屏最多一个 `primary` 实心按钮，其余用 `secondary` / `outline` / `ghost`
- 图标统一 `lucide-react`（16px 默认），不用 emoji
- 焦点环由 `base.css` 的全局 `:focus-visible` 提供（2px `focus` + 2px 偏移）；组件不要整体 `outline: none` 而不给替代。表单控件统一走 `fieldStyles` 的边框 + 光圈；菜单项与自管焦点的浮层用底色或初始焦点体现当前焦点
- 被 `overflow-hidden` 圆角容器裁切的整行触发器（菜单项、Accordion）用 `focus-visible` 底色 + 去掉外轮廓，其余元素保留全局焦点环
- 原生 `option` / `optgroup` 与全局细滚动条已在 `base.css` 按令牌着色，组件不再单独写滚动条或下拉底色样式
- 中性悬停 / 聚焦底色用 `selected`（Admin 页面写 `bg-admin-selected`，Portal 用 `bg-portal-wash`，共享原语用契约 `bg-selected`），尤其在浮层上不要用 `subtle`：三套暗色主题里 Admin 的 `--admin-subtle` 与 `--admin-raised` 同值，`bg-admin-subtle` 会完全看不见。Button 的描边 / 幽灵悬停、菜单项与 Dialog 关闭键已统一；只有 `canvas` / `surface` 上的轻悬停（如主题卡）才用 `subtle`（Portal 用 `portal-inset`）
- **列表行悬停例外**（Admin）：行内可能包含 `*-soft` 状态徽标（进行中 / 待确认等），行悬停只能用 `hover:bg-admin-subtle`（`subtle` 在允许叠加的 6 个表面内），**禁止** `hover:bg-admin-selected` 或把行放进 `selected` 背景；`selected` 仅用于不含软底徽标的导航、筛选与选中态。否则徽标文字对比度会跌到 4.1–4.4:1
- 浮层分工：Dialog 负责 portal、焦点圈定 / 归还、Esc 与滚动锁；DropdownMenu 负责触发器 / 菜单的键盘导航与外部点击关闭，不自动翻转定位；表单里的选项优先用原生 `Select`，不要用下拉菜单代替
- 基础原子组件放 `components/ui/`、跨模块组合件放 `components/common/`、外壳布局放 `components/layouts/`，都不含业务词汇；`components/ui/` 与 `components/common/` 只消费契约角色
- 页面范式：Portal（`pages/PortalPage.tsx` + `pages/portal/`，`data-surface="portal"`）与 Admin（`pages/AdminPage.tsx` + `pages/admin/`，`AppShell` 带 `data-surface="admin"`）各自拥有独立的语义令牌层、标题字体、圆角、阴影、动效预算与壳层；共享的只有地基原语、`components/ui` 的交互与无障碍内核、`BrandMark` / `ThemeSwitcher`（按表面自动换肤）。页面专属组合件留在各自页面目录，不提升为 `components/ui` 共享原语：Portal 有 `TokenSpecimen`（令牌标本）、`SectionNav`（分区导航与滑动指示条）、`SurfaceComparator`（同一主题两种表面）、`MotionLab`（FLIP 重排演示）、`SystemInspector`（三层令牌叠栈与守护规则检视台）、`portalContent`（分区与 FAQ 数据）；Admin 有 `WorkspaceSidebar` / `WorkspaceTopbar`、`StatusOverview`、`UndoNotice`、`ProjectList`、`ProjectDetail`、`ActivityView`、`SettingsView`、`ProjectFormDialog` 与示例数据
- 应用结构：两页都通过根布局拿到首个可聚焦的 skip-link（指向 `#main-content`）；`RootLayout` 按路由把 skip-link 与页面包在对应 `data-surface` 作用域内；`AppShell` 的 `<main>` 与 Portal 的 `<main>` 都带 `id="main-content" tabIndex={-1}`、`scroll-mt-16 outline-none`，Portal 的锚点分区带 `scroll-mt-20`，保证键盘焦点与锚点滚动不被吸顶栏遮挡
- 表单标签用 `htmlFor` + `id` 关联，避免 `<label>` 包住 `<select>` 时把选项文字并入可访问名称

## 7 · 交互状态

| 状态 | 规则 |
| --- | --- |
| 悬停 | 主按钮 → `bg-accent-hover`；次按钮 → `bg-selected`；危险按钮 → `bg-danger-hover`；描边 / 幽灵 / 菜单项 → `bg-selected`（菜单危险项 → `bg-danger-soft`）；`canvas` / `surface` 上的轻悬停与含 `*-soft` 徽标的列表行（主题卡、项目行）→ `bg-subtle`（Portal 对应 `portal-inset` / `portal-wash`）；输入控件（未聚焦）→ 边框 `border-ink-muted`；可点击卡片 → 边框变 `border-line-strong`，不上浮、不发光 |
| 按下 | 按钮 `active:scale-[0.98]`，`duration-fast` |
| 焦点 | 全局 `:focus-visible`：2px `focus` 轮廓 + 2px 偏移；输入控件为 `border-focus` + 3px 20% 透明 `focus` 光圈（覆盖 outline）；菜单项为 `bg-selected` / `bg-danger-soft` 底色，不画外轮廓 |
| 菜单键盘 | 触发器点击或 ↓ / ↑ 打开并聚焦首项 / 末项；↑ ↓ 循环、Home / End 跳转、Enter / Space 触发、Esc 关闭并归还焦点、Tab 关闭后顺移到触发器前 / 后；外部点击关闭 |
| 对话框焦点 | 初始焦点按子元素 `autoFocus` → `[data-autofocus]` → 首个可聚焦元素 → 面板；Tab / Shift+Tab 圈定在面板内；Esc 或关闭后焦点归还打开前元素；多个对话框只有最顶层响应，菜单打开时 Esc 先关菜单 |
| 选中 | 不含 `*-soft` 徽标的导航 / 筛选 / 选中项：`bg-selected text-ink font-medium`（Admin 页面用 `admin-*`，Portal 用 `bg-portal-wash text-portal-ink`；含状态徽标的列表行悬停与选中不用 `selected`，见 §6 行悬停例外）；卡片选中可加 `border-line-strong`；导航可加 2px `accent-text` / `portal-brand-ink` 指示条；不用主色填满整项 |
| 标签页 | 分段式：`SegmentedControl`，底轨 `bg-well`，指示块 `bg-surface shadow-card dark:shadow-top` 以 `transform` 滑动（`duration-base`、`ease-out-expo`），← → ↑ ↓ 循环、Home / End 切换并聚焦；下划线式：2px `ink` |
| 禁用 | `opacity-50`，`pointer-events-none`，`cursor-not-allowed`（不做第三档文字色） |
| 校验失败 | `border-danger` + 3px `danger-soft` 光圈，下方 12px `text-danger` 提示 |
| 加载 | 按钮内容前渲染 `LoaderCircle` 并 `animate-spin`，同时禁用点击；内容区用 `bg-well` 骨架块 |

## 8 · 动效

动效是 UX（结构）→ UI（视觉）之后的第三层责任，分三件事：**反馈**（100ms 内回应操作）、**连续**（状态 / 页面 / 区域切换不硬切）、**编排**（每屏最多一个编排时刻，其余克制）。所有时长、缓动、距离、stagger 来自按表面绑定的动效契约（§3）。

| 场景 | 规则 |
| --- | --- |
| 悬停 / 选中 / 按下 | 颜色过渡 `duration-fast`；按钮 `active:scale-[0.98]`；焦点环立即可见，不等动画 |
| 分段指示块 / 侧栏指示条 / 分区导航指示条 | 只过渡 `transform`，`duration-base`、`ease-enter`；首帧贴合位置，下一帧才启用过渡 |
| 浮层（Dialog / DropdownMenu / UndoNotice） | `data-state="open \| closed"` + `@starting-style`：入场 opacity + 位移（或按触发器原点缩放），退场同向收回，`duration-base`（菜单 `duration-fast`）、`ease-exit`；关闭后由 `usePresence` 保活到退场结束再卸载，期间 `inert` |
| Accordion 展开 / 收起 | grid 行高 `0fr ↔ 1fr` + opacity，`duration-base`、`ease-enter`；收起后 `inert`，不丢内容状态 |
| 列表增删 / 重排 | FLIP（`useFlip`）：带 `data-flip-id` 的行从旧位置 `translate3d` 平移回新位置，新行淡入上移；时长读当前表面 `--duration-base`，减弱动效时直接落位 |
| 数字变化 | `useAnimatedNumber`：320ms `easeOutExpo` 补间；首次渲染直接取终值，减弱动效立即切换 |
| 路由切换（Portal ↔ Admin） | `Link viewTransition` + `::view-transition-old/new(root)`：整页交叉淡化（`duration-slow`、`ease-enter`），不做整页位移；`RootLayout` 用 layout effect 在捕获新快照前复位滚动与焦点 |
| Admin 视图 / 详情切换 | `withViewTransition` 包裹状态更新，整页交叉淡化；项目详情标题与列表行标题共享 `view-transition-name`（`project-title-<id>`），共享元素做形变过渡 |
| 主题 / 明暗切换 | `ThemeProvider` 用 `startViewTransition` 整页交叉淡化，替代「瞬间禁用全部 transition」；不再出现半帧旧色 |
| Portal 首屏 | `animate-reveal` / `animate-reveal-clip` + `stagger-1..6`：眉题 → 标题 → 导语 → 事实 → CTA → 令牌标本依次入场（`duration-reveal`、`ease-editorial`） |
| Portal 分区滚动揭示 | `reveal-view`（`entry 0% → cover 28%`）与 `reveal-view-late`（`entry 12% → cover 44%`）配合 `animation-timeline: view()`；内容默认可见，不支持滚动时间线时直接落到终态 |
| Portal 阅读进度 | `scroll-progress`：`animation-timeline: scroll(root block)` 驱动 `scaleX`，不监听 scroll 事件；减弱动效时隐藏 |
| 减弱动效 | `prefers-reduced-motion` 或 `html[data-motion='reduced']`：`animation: none`（内容落到终态可见）、过渡只保留 `opacity` ≤ 120ms、View Transition 0.01ms、滚动进度条隐藏、JS 驱动的 FLIP / 数字补间 / 侧栏与导航指示条 / 主题 View Transition 全部跳过，滚动改为 `auto` |

只动画 `opacity` 与 `transform`（另有颜色过渡、`clip-path` 与 disclosure 行高）；不做循环装饰动画（加载旋转是唯一的功能性循环）。`animations.css` 只注册被源码使用的 `--animate-*`，死令牌由 `check:ui` 拦截。

## 9 · 禁止

- 硬编码颜色和调色板类：`bg-[#1a1a1a]` `bg-gray-900` `text-white`（调色板已被构建移除；仅主题预览色板等数据驱动色值可内联并注释）
- 跨表面误用令牌：Portal 页面写 `bg-admin-*` / 契约颜色类，Admin 页面写 `bg-portal-*` / 契约颜色类，共享原语写任一表面专属类（由 `check:ui` 拦截）
- 把 Portal 与 Admin 的令牌改成同一套取值：`check:ui` 的表面分叉校验会直接失败
- 未登记的任意 Tailwind 值（`text-[11px]`、`grid-cols-[…]` 等）：由 `npm run check:ui` 拦截，例外见 §12
- 在 `selected` / `sidebar` 上放 `*-soft` 浅底徽标（对比度不达标）；Portal 在 `wash` / `inset` 上放 `portal-*-soft` 徽标；在这些表面用 `tone="neutral"` 或纯文字
- 单色混染：背景、侧栏、卡片、边框、文字用同一色相的深浅铺满
- 非主操作的发光边框、霓虹阴影、彩色边框卡片、渐变文字
- 全屏光斑、暗角、大面积彩色背景；`portal-halo` 用在非首屏区域或 Admin 页面
- 用透明度凑悬停态（`hover:bg-accent/90`）：状态一律走显式令牌
- 在组件里直接 `import` `stores/` 或 `data/`；在 `features/` 之间互相 import
- 引入第三方 UI 组件库或复制其默认视觉

## 10 · 验收

每套主题 × 浅色 / 暗色 × 两个表面，共 12 种组合，逐一检查：

1. 灰度截图：区域和主次仍可分辨
2. 遮住主色：界面仍完整可用，主色面积目测 ≤ 5%
3. 对比度：`npm run check:ui` 的 912 组配对全部达标（Admin 与 Portal 各自的允许配对矩阵；`*-soft` 只在各自允许表面 ≥ 4.5:1；实底按钮文字 ≥ 4.5:1；`line-strong` / `focus` ≥ 3:1；已核对值见 themes.md §10）；Gate B2 另在浏览器里抽查真实计算色
4. 切换主题时明暗与表面不变，切换明暗时主题与表面不变
5. 所有组合下组件代码零改动；同一共享 Button 在 Portal 与 Admin 下分别呈现品牌圆角 CTA 与紧凑工作台按钮
6. Portal 与 Admin 并排截图能一眼看出两种设计语言（字体、纸面 / 工作台色阶、圆角、阴影、动效节奏）；`check:ui` 的「表面分叉」校验通过
7. 键盘 Tab 能看到焦点环；开启减弱动效后无位移动画、无滚动揭示与数字补间，浮层立即卸载，View Transition 瞬间完成
8. 浮层可全键盘操作：菜单方向键 / Home / End / Esc / Tab 与外部点击正常，对话框焦点圈定、关闭后回到触发元素；关闭退场期间 `inert` 且不可点击
9. 分段控件指示块对齐当前项、方向键可切换并选中；Accordion 收起项不出现在 Tab 顺序中，展开不丢内容状态
10. 320 / 375 / 390 / 768 / 1024 / 1440 无横向溢出；Portal 首屏揭示与滚动揭示不影响可读性（不支持滚动时间线或减弱动效时内容直接可见）
11. 路由、Admin 视图 / 详情、主题切换走 View Transition 交叉淡化；项目详情标题与列表行共享元素；浏览器不支持 View Transition 时直接切换且不报错
12. 列表增删 / 筛选 / 归档用 FLIP 平移，Accordion 行高过渡正常，主题切换不再出现半帧旧色或整页闪烁

## 11 · 新增或修改主题

1. 按 [themes.md](./themes.md) §1 的方法**分别为 Portal 与 Admin** 推导，填两组浅色 / 暗色值；不要互相复制
2. 在 `src/styles/admin.css` 加 `html[data-theme='名字']` 与 `html.dark[data-theme='名字']`（完整 28 个颜色令牌 + 5 个结构令牌），核对 §4 Admin 约束
3. 在 `src/styles/portal.css` 加 `html[data-theme='名字'] [data-surface='portal']` 与 `html.dark[data-theme='名字'] [data-surface='portal']`（完整 24 个颜色令牌 + 5 个结构令牌），核对 §4 Portal 约束
4. 同步 `docs/reference/themes.md`（§4–§9 色值表、结构表与预览色板）
5. `src/constants/theme.ts` 的 `THEMES` 加一条（`label` / `hint` / `preview.portal` / `preview.admin`，字段见 themes.md §9），`types/theme.ts` 的 `ThemeId` 加联合成员
6. `index.html` 防闪烁脚本的 `validThemes` 加新 id
7. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 会先执行两者）确认同步、表面分叉与 912 组对比度全部达标
8. 走完 §10 的 12 种组合验收

## 12 · 样式护栏与例外

`scripts/check-ui.mjs`（`npm run check:ui`，`build` 前置）分三部分：

1. **对比度矩阵**：分别解析 `admin.css` 与 `portal.css`，校验两个表面 × 3 套主题 × 浅/暗的允许配对矩阵（§4）共 912 组。`*-soft` 用 sRGB 合成近似并留缓冲；它**不能替代**真实浏览器计算色，Gate B2 仍须实测。
2. **表面隔离**：两个表面的契约绑定完整且只引用各自令牌或地基原语（字体 / 缓动 / 像素）；词表不混用（多出或少一个令牌都会失败）；每个主题 × 明暗下 `admin-accent` ≠ `portal-brand`、`admin-accent-text` ≠ `portal-brand-ink`、`admin-canvas` ≠ `portal-paper`、`admin-surface` ≠ `portal-card`、软底比例不同；`rounded-md`、`font-display`、`--duration-base`、`--ease-enter` 在两个表面解析为不同值；`foundation.css` 不得出现语义颜色值；`animations.css` 注册的 `--animate-*` 必须被源码使用（无死令牌），且必须存在 `html[data-motion='reduced']` 规则与运行时写入者（`dataset.motion`）。
3. **源码守卫**：扫描 `src/**/*.{ts,tsx,css}`——
   - 除 `src/styles/` 与 `src/constants/theme.ts` 外禁止裸 hex / `rgb()` / `hsl()`；
   - 除 `src/styles/animations.css` 外禁止 `!important`（只留给减弱动效覆盖）；
   - 非样式源码禁止 `<style>` 与局部 `--css-var:` 声明；除主题元数据/类型外禁止主题 id 字面量或按主题 id 写分支；
   - **表面命名空间**：Portal 文件（`pages/PortalPage.tsx`、`pages/portal/`）不得出现 `admin-` 令牌类或契约颜色 / 阴影类；Admin 文件（`pages/AdminPage.tsx`、`pages/admin/`、`components/layouts/`）不得出现 `portal-` 令牌类或契约颜色 / 阴影类；共享原语（`components/ui/`、`components/common/`）不得出现 `portal-` / `admin-` 工具类，也不得使用 `font-editorial` / `text-portal-*` / `duration-reveal` / `portal-halo`；
   - `data-surface` 只允许在 `app/router.tsx`、`pages/PortalPage.tsx`、`components/layouts/AppShell.tsx` 声明；
   - 禁止未登记的任意 Tailwind 值（含负前缀与 `[padding:…]` 形式）；禁止在 `components/ui` 之外出现同名原语文件（防 fork）；
   - 表单字号守卫：`fieldStyles.ts` 必须保留 `text-base`（16px）且不得回退到 `text-sm`（防 iOS Safari 聚焦自动放大）。

**例外登记（Exception Log）**

| 规则 | 例外位置 | 原因 / 代价 | 验证 |
| --- | --- | --- | --- |
| 裸色值仅允许在令牌源与主题元数据 | `src/styles/*.css`、`src/constants/theme.ts`（色值只在 `THEMES[].preview`） | 预览色板是数据驱动的主题示意色，不是组件样式；与 `admin.css` / `portal.css` 同源，由 `check:themes` 强制一致 | `check:themes` + `check:ui` |
| 数据驱动的内联样式（非裸色字符串） | `ThemeSwitcher` 预览色板（`THEMES[].preview[surface]`）；`SurfaceComparator` 两块缩略界面（`THEMES[].preview.portal/admin`）；`WorkspaceSidebar` 缩略色板；`ProjectList` / `ProjectDetail` 进度条 `scaleX`；`StatusOverview` 分布条 `flexGrow`；`SegmentedControl`、`WorkspaceSidebar`、`SectionNav` 指示块几何（`getBoundingClientRect`）；`ProjectList` / `ProjectDetail` 的 `viewTransitionName`（`project-title-<id>`） | 值来自主题元数据、运行时测量或元素 id，无法用静态类表达；不引入局部令牌命名空间 | 12 组主题 × 表面浏览器验收 |
| `!important` | `src/styles/animations.css`（减弱动效覆盖） | 可访问性的运行时不变量，只此一处 | 源码守卫 + 减弱动效验证 |
| 任意 Tailwind 值 | 白名单（`scripts/check-ui.mjs` 的 `ARBITRARY_ALLOWLIST` 路径与之对应）：`Button` `active:scale-[0.98]`；`Dialog` `max-h-[min(86dvh,52rem)]`、`[&_svg]:size-4`；`DropdownMenu` `[&_svg]:size-4`；`fieldStyles` 两个 `color-mix` 焦点光圈；`SearchField` `[&::-webkit-search-cancel-button]:appearance-none`；`pages/admin/ProjectList.tsx` 网格 `grid-cols-[minmax(0,1fr)_auto]` / `md:grid-cols-[minmax(0,1fr)_84px_156px_32px]` 与 `pages/AdminPage.tsx` 的 `xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]`、`md:grid-cols-[minmax(0,1fr)_84px_156px_32px]` | 现有组件几何 / 原生控件 / 焦点圈的精确值，Tailwind 标准尺度无法等价表达；新增任意值必须先评估标准尺度，再登记到 `check-ui` 白名单与本节。长文本换行用标准 `wrap-anywhere` / `break-words` | `check:ui` |
| `rounded-full` | 状态圆点、头像圆块、进度条与分布条轨道 / 填充 | 4 / 6 / 8 / 10px（Portal 6 / 10 / 16 / 24px）不适用于圆点与细长条；不新增胶囊按钮 | 视觉验收 |
| 无独立 z-index token | 固定阶梯 `z-0` 分段 / 侧栏 / 导航指示块 → `z-10` 分段选项与导航项 → `z-20` 吸顶顶栏 → `z-40` 撤销提示条 → `z-50` Dialog、DropdownMenu、skip-link（见 §3 尺度表） | 层级数量少且稳定；任意 `z-[…]` 被守卫拦截；新增层级先更新 §3 表与例外表 | 源码守卫 + 浮层/键盘验收 |
| 无独立 spacing / measure token | Tailwind 默认 4px 尺度 + `max-w-6xl` 容器与 `max-w-xl`–`max-w-2xl` 行长约定 | 避免为一次性页面造平行尺度层；若出现第二个消费者再提升为 `@theme` 静态令牌 | `check:ui` 任意值拦截 |

**真实浏览器验证（不可由脚本替代）**：`check:ui` 与 `check:themes` 只代表源码与令牌矩阵通过。交付前必须在浏览器实测 320 / 375 / 390 / 768 / 1440 渲染与无横向溢出、12 组（表面 × 主题 × 明暗）实际计算色（重点是 `*-soft` 徽标在允许表面上、`line-strong` 边界、Portal 品牌实底与反白带、焦点环）、键盘全流程 / 焦点可见、reduced-motion、200% 缩放与内容极值；最近一次实测记录见 [current-state.md](./current-state.md)。
