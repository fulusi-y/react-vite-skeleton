# 动效与连续性编排（Motion & Choreography）

> 动效不是“视觉做完后加一点糖”，也不是“克制 = 不动”。真实顺序是 **UX（任务/状态/空间关系）→ UI（视觉系统/构图/层级）→ Motion（从哪来、到哪去、谁保留）**：动效在视觉方向确定后做编排，但它要表达的状态与空间关系必须在 UX Contract 里就有记录。  
> 本文件是 Stage 2.5（Motion Plan）与 Gate M / Gate B2 的判据；与 [`modern-craft-floor.md`](modern-craft-floor.md) §3.7 的关系：§3.7 管“防 slop 的底线”，本文件管“把连续性做出来”。

## 1. 三类动效职责（先分清，再谈预算）

| 职责 | 回答什么 | 例子 | 预算 |
|---|---|---|---|
| **反馈 Feedback** | “我的操作被看见了吗？” | 按压/悬停、开关滑块、校验错误、加载→内容、计数/进度变化、保存/撤销、复制成功 | **必需**，不做 = 缺状态；≤100ms 内给出第一反馈 |
| **连续性 Continuity** | “我从哪来、到哪去、什么没变？” | 路由切换、视图/Tab 切换、浮层从触发器方向进出、主题交叉淡化、列表增删位移、共享元素（行→详情）、锚点滚动、返回保留滚动 | **必需**，不做 = 硬切（Hard failure）；不计入 authored moment 预算 |
| **编排 Choreography** | “这一屏想让人先看到什么、节奏如何？” | 首屏分段揭示、标题遮罩揭示、滚动驱动的章节节拍、粘性叙事、签名交互 | **有预算**：每视口最多 1 个 authored moment（或选择静止）；其余让位 |

> 把三类混为一谈，就会得到两种廉价：要么全页统一 `fadeInUp` + 每卡 hover scale（slop），要么为了“克制”把路由/浮层/状态切换全部硬切（static）。**结构连续性不是装饰，不能以“克制”为名删掉。**

## 2. 顺序与产物

1. **UX Contract（Stage 1）**：记录“状态与空间关系清单”——有哪些视图/Tab/分区、哪些状态变化（加载/空/错/成功/筛选/删除撤销/保存）、哪些对象跨屏延续（列表行→详情、触发器→浮层）、哪些操作高频（键盘/批量）。
2. **Direction Plan（Stage 2）**：写 **Motion direction**——本表面动效性格（见 §4）、唯一 authored moment（或明确静止）、动效令牌映射到 Foundation Contract（duration/easing/distance/stagger/spring，不另起平行值）。
3. **Motion Plan（Stage 2.5，Gate M）**：把 UX 清单映射成“屏/区域/状态 → 动效方案”，含降级与性能预算。**不是每个页面都要重写**：同一套壳层/组件可复用已通过的 Motion Plan，只补新屏/新交互。
4. **实现（Stage 3/4）**：先接令牌与 `View Transitions`/presence 机制，再落页面级编排；Gate B2 按 §9 真实渲染验证。

### Motion Plan 模板（6–12 行/屏，或一张矩阵）

```text
Motion Plan — [路由/屏幕/区域]
- 表面与性格：[Operate 快/准/有方向 | Persuade 编辑式/分段/滚动驱动 | Read 仅进度与反馈 | Utility 即时]
- 令牌：duration [fast/base/slow/reveal] · easing [enter/exit/spring] · distance · stagger（全部来自 Foundation Contract）
- 路由/视图切换：enter/exit/方向/共享元素（哪些对象保留、哪些交叉淡化、持久壳层不重播）
- 区域/滚动：首屏编排（stagger 顺序/唯一 authored moment）· 分区揭示（内容默认可见，滚动增强）· 吸顶/进度/scroll-spy
- 状态变化：筛选/搜索/增删/保存/撤销/加载→内容/错误（类型、时长、可打断、乐观更新）
- 浮层：origin 锚点 · enter/exit 时长（exit ≤ enter）· 遮罩 · 焦点与滚动锁
- 主题/明暗：交叉淡化策略（View Transition 或 scoped 颜色过渡），不做整页闪断
- 减弱动效：等价的静态构图（内容可见、无位移/视差/自动滚动；保留 ≤120ms 淡入或即时切换）
- 性能：只动 transform/opacity/clip-path（+ 颜色/背景过渡、disclosure 的 grid 行高）；不逐帧 scroll；不阻塞输入
```

## 3. 连续性分类与规则（Hard 级：不得硬切）

1. **路由 / 页面切换**
   - 优先用平台 View Transitions（`document.startViewTransition` / 框架封装）做整页交叉淡化 + 共享元素（同一对象跨路由保留：列表行→详情标题、品牌标记、主题卡）；不支持时降级为容器入场（fade + 小位移），不得空白闪断。
   - 持久壳层（侧栏/顶栏/页脚）不重播入场；只有内容区/变化区域过渡。方向性：向前进入 → 内容从右侧/下方小幅进入；返回 → 反向；不要每次同一种 fade。
   - 滚动与焦点：新路由滚到顶部并把焦点交给主标题（或 hash 目标）；POP 保留浏览器滚动恢复；不要用动画延迟焦点。
   - 键盘/高频：键盘触发可缩短为即时或 ≤120ms；不阻塞导航。
2. **视图 / Tab / 分段切换**
   - 同一壳层内切换用 shared-axis（水平或垂直方向一致）：新内容从方向侧滑入 8–16px + 淡入，旧内容更快退出；切换期间壳层/标题位置不跳。
   - 分段/Tab 指示块用 `transform` 滑动（可打断、可重定向），不硬切背景；切换后滚动位置按语义处理（同层筛选保留，换视图回顶）。
   - 若内容区高度变化，避免整页跳动：保持容器最小高度或让内容自然过渡。
3. **浮层（Dialog / Dropdown / Popover / Toast / 命令面板）**
   - **必须同时有 enter 与 exit**；exit 更快更小（约为 enter 的 60–80%）。不得 `open === false` 直接卸载导致瞬没。
   - 菜单/Popover 的 `transform-origin` 锚定触发器；Dialog 从视口中心或触发区域缩放 0.96→1 + 淡入；Toast 从底部/角落滑入，退出淡出+小幅位移。
   - 实现：presence 状态（关闭后延迟卸载）或 CSS `@starting-style` + `transition-behavior: allow-discrete`；遮罩淡入淡出与面板同步；关闭后焦点归还触发元素。
   - 不要给工具型浮层加 bounce/elastic；弹簧只允许极轻微（无过冲或 ≤2% 过冲）。
4. **列表 / 数据变化**
   - 筛选/搜索/排序导致的增删：用 FLIP（First-Last-Invert-Play）或 View Transitions 让保留项平滑位移；新增项可小 stagger（≤6 项，每项 30–50ms），删除项快速淡出；不要整表重播入场。
   - 删除/撤销：被删行先退出/占位，撤销条出现时列表让位（FLIP），撤销后行回原位；撤销条自动消失时也要有 exit，不抢焦点。
   - 数字/进度/图表：变化时 tween（数字 roll/插值、进度条 transform scaleX、分布条 flex-grow/宽度过渡），不要瞬跳；数据首次加载不跑长动画。
5. **展开 / 折叠（Accordion / Disclosure / 高级选项）**
   - 用 `grid-template-rows: 0fr → 1fr` + 内容 opacity，或等效高度过渡；不要 `hidden` 硬切；chevron 旋转用 transform；收起后内容仍从 Tab 顺序与可访问树移除（`visibility`/`inert` 或条件渲染）。
6. **主题 / 明暗切换**
   - 用 View Transition 做整页交叉淡化（约 200–320ms，或表面令牌定义的 `--duration-slow`），或只对 `background-color/border-color/color/fill/stroke` 做 scoped 颜色过渡；**不得用 `* { transition: none !important }` 造成硬闪**，也不得让每个元素各自以不同时长变色导致脏乱。
   - 切换期间不做位移动画、不重播内容入场、不重置滚动；主题预览卡选中态要有过渡（指示块/边框/勾选）。
7. **区域 / 滚动编排（长页面）**
   - 首屏：唯一 authored moment（分段 stagger ≤6 步、标题遮罩/裁切揭示、主视觉轻微视差），其余静态；内容默认可见，动画从已可见状态出发（不要初始 `opacity:0` 等 JS）。
   - 分区：滚动驱动揭示用 CSS `animation-timeline: view()` 或 IntersectionObserver，内容在未支持/减弱动效时完整可见；相邻区块用留白/背景带/细线/粘性过渡衔接，不每段同一套入场。
   - 导航：scroll-spy 高亮当前分区（滑动指示条），锚点平滑滚动尊重 reduced-motion；阅读进度条可选但只用 transform/scaleX。
   - **禁止**：scroll-jacking、强制吸附（尤其移动端）、每帧 scroll 回调、把正文藏到动画结束、多段同时跑滚动叙事。
8. **点击 / 按压 / 状态反馈**
   - 按压 `scale(.98–.985)` 或位移 1px，90–120ms；hover 过渡 120–180ms；focus-visible 即时出现不淡入；加载→内容用交叉淡化或同形骨架，按钮宽度不跳；校验错误淡入/位移 ≤4px，不抖屏。
   - 开关/复选/分段用 transform 移动滑块，不硬切；切换目标状态可打断（transition 可重定向）。

## 4. Surface 动效语法（与 Surface Map 对齐；共用底线，不共用性格）

| Surface | 性格 | 时长档 | 缓动 | 允许 | 禁止 |
|---|---|---|---|---|---|
| **Operate**（管理端/工作台） | 快、准、有方向、可打断 | fast 90–120 / base 160–200 / slow 240–280ms；exit 更短 | ease-out-expo / 轻 spring（仅浮层） | shared-axis 视图切换、浮层 origin 进出、列表 FLIP、数字/进度 tween、scroll-spy、命令面板 | 首屏叙事动画、滚动揭示每段入场、每卡 hover scale、bounce/elastic、装饰循环 |
| **Persuade / Portal** | 编辑式、分段、滚动驱动、有呼吸 | fast 120–150 / base 200–240 / slow 320–420 / reveal 520–680ms；stagger 60–80ms | ease-editorial / ease-out-expo / 轻 spring | 首屏 stagger + 遮罩揭示、滚动驱动分区、共享元素路由过渡、主题交叉淡化、粘性章节/进度、唯一 authored moment | 每段同一 fadeInUp、全页 blur-in、多个跑马灯、scroll-jacking、移动端强制吸附 |
| **Experience**（作品/展示） | 内容为主，界面退后 | 同 Portal，可略长 | 柔和 ease-out | 作品切换交叉淡化/位移、图集/对比滑块、策展节奏 | 界面动效抢过作品、自动轮播无暂停 |
| **Read**（文档/阅读） | 安静、只做反馈与进度 | fast 100–140 / base 160–200ms | ease-out | TOC scroll-spy、阅读进度、代码复制反馈、锚点平滑滚动、目录展开 | 大段入场动画、滚动揭示、hero 动效、装饰循环 |
| **Utility**（微件/命令面板） | 即时、零等待 | 80–140ms，键盘触发即时 | ease-out | 打开即聚焦的淡入/缩放（≤120ms）、结果列表即时更新 | 任何入场叙事、stagger、bounce、延迟聚焦 |

> 每个表面必须在 Foundation Contract 里绑定自己的动效令牌（duration/easing/distance/stagger），共享原语消费契约令牌，因此同一个 Dialog 在 Admin 与 Portal 下节奏不同、行为一致。

## 5. 令牌与实现

- **令牌最小集合**：`duration-instant/fast/base/slow/reveal`、`ease-enter/ease-exit/ease-spring/ease-editorial`、`distance-sm/md/lg`、`stagger`（按表面绑定，见 `design-system-and-tokens.md` §5.2）。**死令牌**（定义了没有任何消费者）要么使用要么删除，由 Gate S / B2 检查。
- **可动画属性**：`transform`、`opacity`、`clip-path`/`mask`、`filter`（克制）；颜色/背景/边框颜色可过渡但须走语义令牌；展开折叠允许 `grid-template-rows`；**禁止**动画 `width/height/top/left/margin/box-shadow` 与 `transition: all`。
- **可打断优先**：状态切换用 CSS transition 或可重定向的 tween，不用不可打断的 keyframes；拖拽/连续手势期间关闭过渡，松手恢复。
- **View Transitions**：路由/主题/共享元素用 `document.startViewTransition` 或框架封装；为 `::view-transition-old/new(root)` 指定时长与缓动（来自令牌）；`view-transition-name` 只给真正跨屏延续的对象，且同一时刻唯一；不支持时降级为容器入场，不报错。
- **Presence / 退场**：JS 维护 `open → closing → unmounted` 或 CSS `@starting-style` + `transition-behavior: allow-discrete`；退场期间保留焦点管理与 `aria-hidden`/`inert`，不要让读屏读到正在退场的浮层。
- **性能**：只用合成层属性；`will-change` 仅给确实会动画的少量元素并在结束后移除；不逐帧读布局；长列表分页/虚拟化；减弱动效/低端设备下自动降级。
- **状态可见性**：动效不能是唯一反馈（颜色/文字/ARIA 同步变化）；`aria-live` 公告不要被动画延迟。

## 6. 减弱动效（Reduced Motion）

- 不是“把时长改成 0.01ms 就完事”：必须提供**等价的静态构图**——内容默认完整可见、无位移/视差/自动滚动/循环；路由/视图/主题切换可即时切换或 ≤120ms 淡入；浮层可直接出现/消失但仍保留焦点与 `aria-hidden`；scroll-spy 仍更新当前项。
- 尊重 `prefers-reduced-motion: reduce` 与产品内手动开关（`html[data-motion='reduced']`）；手动开关必须有真实消费者，不能只写 CSS。
- 减弱动效下不得出现“内容初始 opacity:0 且动画被禁用后永远不可见”。

## 7. 仍是 slop 的清单（不要用“做动效”当借口）

- 每段/每卡统一 `fadeInUp` + 同样 stagger；每张卡 hover `scale(1.05)`；所有按钮/状态点 pulse/breathe；全页 blur-in；utility bounce/elastic；滚动劫持与强制吸附；多个跑马灯/自动轮播；给静态标题/导航/表格行加入场；>1 个 authored moment 同屏；动效时长 >300ms 用于高频操作；exit 比 enter 还抢戏；从 `scale(0)` 入场；默认 CSS `ease`；无 reduced-motion 或降级后内容不可见。
- **反向 slop**：把“克制”理解成路由/视图/浮层/主题/状态切换全部硬切；只有入场没有退场；条件渲染直接替换；用 `* { transition: none !important }` 掩盖过渡问题。

## 8. Gate 判据

- **Gate M（Motion & Continuity，Stage 2.5）**：Motion Plan 覆盖屏/区域/状态/浮层/主题/减弱动效；令牌映射到 Foundation Contract；唯一 authored moment 明确；没有把连续性当装饰删掉；没有与 UX 状态清单冲突。Prompt-only 同样审 Motion Plan 并标注未渲染。
- **Gate B2（真实渲染）**：逐项实测——路由/视图/Tab/主题/浮层/列表/展开/删除撤销是否都有过渡且无硬切；exit 存在且短于 enter；按压/开关/加载→内容/校验有 ≤100ms 第一反馈；scroll-spy 与锚点正常；首屏/分区内容默认可见、无 scroll-jacking；减弱动效下内容完整且切换不闪断；动效令牌真实被消费、无死令牌；无 console 错误/布局跳动/掉帧。
- **常见失败**：只写“加了过渡”但没有退场；主题切换硬闪；视图切换整页重播入场；列表筛选整表重挂；滚动揭示导致内容初始不可见；`prefers-reduced-motion` 下白屏；定义了 `ease-spring`/`duration-slow` 却无任何消费者。
