# 0003 动效作为独立第三层（UX → UI → Motion）

日期：2026-12-29

## 背景

[0002](0002-split-portal-admin-token-layers.md) 之后两个表面的视觉语言已经分开，但动效仍只是零散点缀：主题切换靠禁用全部过渡躲避半帧旧色，Dialog / Dropdown 直接挂载卸载没有进出场，列表增删重排瞬移，路由与视图切换硬切，Portal 首屏只有一组 `animate-reveal`，滚动时屏与屏之间没有任何节奏变化。骨架里可展示的区域也太少——Admin 只有「概览 / 项目」两个视图，Portal 只有首屏、主题与规范三块，没有足够真实的功能去承载区域切换、状态切换、内容增删这些连续性效果。

同时 `.agents/skills/ux-ui-craft` 把动效放在「设计点」里顺带一提，没有独立阶段与审查门，导致做页面时按 UX → UI 走完就收工，动效变成最后「加点糖」或者被克制误读为静止。

## 决定

1. **Skill 先改流程**：`ux-ui-craft` 升级到 3.9.0，新增 `references/motion-and-choreography.md` 与 **Stage 2.5 Motion Plan / Gate M**——动效是独立第三层，区分反馈（必需，≤100ms 第一反馈）、连续性（必需，硬切即失败）、编排（有预算，每视口 ≤1 个），按表面定义动效性格与令牌，并要求减弱动效给出等价静态构图。
2. **动效契约令牌按表面绑定**：`admin.css` 的 `:root` 与 `portal.css` 的 `[data-surface='portal']` 各自绑定 `--duration-fast/base/slow/reveal`、`--stagger`、`--motion-distance`、`--ease-enter` / `--ease-exit`（Admin 120 / 180 / 240 / 320ms、40ms、6px、`ease-out-expo`；Portal 140 / 220 / 420 / 640ms、70ms、10px、`ease-editorial`）。`animations.css` 只引用变量，不写死毫秒；`foundation.css` 只保留缓动原语。
3. **连续性机制统一为四类**：
   - 路由 / Admin 视图 / 项目详情 / 主题切换 → `lib/motion.ts` 的 `withViewTransition`（`flushSync` 包裹更新）或 `Link viewTransition`，由 `::view-transition-old/new(*)` 交叉淡化；项目标题在列表与详情间共享 `view-transition-name`。
   - 浮层与提示条（Dialog / DropdownMenu / UndoNotice）→ 始终挂载或由 `usePresence` 保活到退场结束，`data-state="open|closed"` + `@starting-style` 双向过渡，退场期间 `inert`。
   - 列表增删 / 筛选 / 归档 → `useFlip` 读旧位置做 `translate3d` 平移，新项淡入上移；Accordion 用 `grid-template-rows: 0fr ↔ 1fr` 行高过渡。
   - 数字与指示条 → `useAnimatedNumber` 补间统计值；SegmentedControl、侧栏与分区导航的选中指示条只过渡 `transform`，首帧贴合后下一帧才启用过渡。
4. **编排只给 Portal 首屏与滚动**：首屏 `animate-reveal` / `animate-reveal-clip` + `stagger-1..6` 依次入场；分区标题与卡片用 `animation-timeline: view()` 的 `reveal-view` / `reveal-view-late`；页头阅读进度用 `scroll-progress`（`scroll(root block)`）；`useScrollSpy` 驱动分区导航当前项。Admin 只做反馈与空间连续，不做滚动编排。
5. **减弱动效是显式维度**：`MotionPreference`（`system` / `reduced`）存 `ui-motion`，`MotionProvider` 同步 `html[data-motion='reduced']`，`index.html` 预涂避免闪烁；`prefers-reduced-motion` 与 `data-motion` 共同触发：动画落到终态可见、过渡只留 `opacity` ≤ 120ms、View Transition 0.01ms、JS 驱动的 FLIP / 补间 / 指示条 / 主题过渡跳过、滚动改回 `auto`。
6. **骨架补足真实区域来承载效果**（不是为动效硬凑）：
   - Portal：分区导航 + 阅读进度、`SurfaceComparator`（同一主题两种表面的真实对比）、`MotionLab`（动效语法 + FLIP 重排演示）、FAQ 手风琴、收尾带；`ThemeSwitcher` 增加动效偏好。
   - Admin：新增「活动」「设置」视图与项目详情区域（返回列表恢复焦点到触发行）；项目列表行名成为打开详情的按钮；设置视图提供外观、示例数据重置与关于。
7. **护栏**：`check:ui` 把动效令牌纳入契约检查（两个表面的 `--duration-base` / `--ease-enter` 必须解析为不同值）、允许契约绑定引用 `--ease-*`、检查 `--animate-*` 无死令牌、要求存在 `html[data-motion='reduced']` 规则与运行时写入者；`!important` 例外只保留在 `animations.css`（减弱动效兜底）。

## 后果

正面：

- 两个表面的动效节奏由令牌决定：同一个 Dialog / SegmentedControl 在 Admin 下快而准，在 Portal 下更慢更柔，与 0002 的视觉分叉一致。
- 硬切被消除：路由、视图、详情、主题、浮层、列表、手风琴、数字都有明确的进入与退出，退场总是短于入场且可中断。
- Portal 的滚动有了节拍（首屏入场 → 分区揭示 → 阅读进度 → 分区高亮），Admin 保持紧凑不抢任务。
- 减弱动效是产品内可切换的偏好，而不是只能改系统设置；所有 JS 动效有静态等价。
- 动效回归（死令牌、表面动效趋同、缺减弱动效规则）会让构建失败。

负面：

- 维护面扩大：`lib/motion.ts`、五个动效相关 hooks、`animations.css` 的进出场工具与 View Transition 规则需要一起维护；新增动效要走契约而不是随手写 `transition-all`。
- View Transition 对 DOM 结构有要求（同一时刻 `view-transition-name` 唯一、`RootLayout` 必须在快照前完成滚动 / 焦点复位），调试成本高于普通过渡。
- `usePresence` 让浮层在关闭后短暂保持挂载，调用方必须传 `inert` 并忽略退场期间的遮罩点击。
- 浏览器不支持 View Transition 或 scroll-driven animations 时降级为直接切换 / 直接可见，编排效果减弱但功能不受影响。

## 备选方案

- **继续只用 CSS `transition` / `animate-*` 点缀**：实现最省，但解决不了路由与视图硬切、浮层无退场、列表瞬移，动效仍然只是装饰。
- **引入动画库（Framer Motion / Motion One 等）**：编排能力更强，但骨架约定「现有栈能满足就不加依赖」，且布局动画与 View Transition 的能力已覆盖当前需求；后续确有复杂手势 / 拖拽编排再评估。
- **把动效也拆成每表面独立的一套 `animations.css`**：表面差异只体现在令牌（时长 / 距离 / 缓动）与使用范围上，机制与可访问性行为应保持一套；拆文件会让减弱动效与 View Transition 规则重复。
- **不做手动减弱动效开关，只跟随系统**：少一个设置项，但用户无法在应用内临时关闭；骨架把偏好作为独立维度（`ui-motion`）保留，且不影响主题与表面。
- **为展示动效堆更多演示区块（滑块、视差、循环动画）**：违反「每视口 ≤1 个编排、不做循环装饰动画」的原则，也会让骨架偏离真实产品结构；补的是活动、详情、设置、FAQ、对比这些本来就该有的区域。
