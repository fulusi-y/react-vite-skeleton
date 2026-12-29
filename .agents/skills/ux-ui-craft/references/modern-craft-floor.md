# 现代 Craft Floor：高级、合理、无 AI 感

> 来源：对 Anthropic `frontend-design`、`impeccable`、`Taste Skill`、`Hallmark`、`finesse-ui`、`design-motion-principles`、`frontend-ui-engineering` 等的方法综合（研究记录见 `skills/_research/ux-ui-skills/`）。  
> 用法：**先完成 [`ux-architecture-playbook.md`](ux-architecture-playbook.md) 的 UX/IA/任务流与 UX Contract，并通过 Gate A（UX Focus Gate）后**，才用本文件定视觉方向/做视觉验收；视觉不能掩盖结构问题。**视觉方向前还必须通过 [`design-system-and-tokens.md`](design-system-and-tokens.md) 的 Stage 0.5 + Gate S（Design System Foundation）**：本文件的配色/字体/间距/表面规则必须映射到已批准的 Token/原语体系，不得另起平行系统；例外按 §2 后“例外协议”记录。**Create/Redesign 定视觉方向前**做方向计划与反默认检查；**Optimize/Audit** 作为视觉补充审查清单；**Implement 交付前**逐项验收（Prompt-only 对应 Gate B2-P 规格审查，见 §4 Gate 4）。它是默认底线与反射清单，不是每次都要背给用户的教条；其中 **Hard Floor 不可豁免**，其余 Reflex 默认在 brief/品牌明确要求时才可覆盖并说明理由。  
> 方向/工艺清单只防“廉价与失误”；**要让发散考虑不漏项（边距/间距、区块衔接、hover/状态、节奏、移动降级），在 UX 与视觉方向确定后配合 [`core-design-points.md`](core-design-points.md) 的 31 个核心母题选 4–8 个并写具象决策**（设计点仅辅助，不驱动流程）。

## 1. 方向计划与反默认（动工前）

### Direction Plan（Create / Redesign 必做）

在写代码或锁定构图前，用 6–10 行写清：

```text
Direction Plan
- Palette：4–6 个命名色（底/面/主文字/次文字/强调/状态），说明来源（材质/场景/品牌）
- Type：1–2 个字体族及角色 + 字号尺度与正文行长
- Layout concept：一句话布局概念 + ASCII wireframe 或对齐方式
- Principles：3 条让这个页面只属于当前产品/主题的原则
- Material：real / pictures / absent（哪些是真实素材、哪些用库图/占位、哪些证据缺失）
- Motion：表面动效性格（Operate 快/准/有方向；Persuade 编辑式/分段/滚动驱动；Read 仅反馈与进度；Utility 即时）+ 唯一的 authored moment 或“保持静止”；映射到 Foundation motion token（duration/easing/distance/stagger/spring）；**结构连续性（路由/视图/浮层/主题/列表/展开）是底线，不计入 authored moment 预算，详见 [`motion-and-choreography.md`](motion-and-choreography.md)**
- Core Points：从 core-design-points.md 选 4–8 个核心母题，并在下方写出具象决策（尤其间距/区块衔接/hover/移动降级）
- Foundation：映射到已通过 Gate S 的 Foundation Contract（语义 Token/原语/主题轴）；需要新 Token/组件时写明归属、迁移、回退与例外，不另起平行体系
```

### 两遍式反默认检查

1. **第二遍对照 brief**：如果同类产品也会给出同样的方向，改掉至少一处，并说明改了什么、为什么。
2. **Two-Altitude Reflex Check**：
   - 一阶：仅凭行业能否猜出主题+配色？（咖啡→暖米+黄铜；AI SaaS→紫光+Inter；律所→藏蓝+金）
   - 二阶：仅凭“行业 + 你刻意避开的反例”能否猜出？（“不是 SaaS 奶油风”→社论衬线；fintech 不藏蓝金→终端暗色；craft 不米色→酒红+衬线）
   - 当前饱和的二阶通道：editorial 大衬线+奶油、phosphor 终端暗色、brutalist Helvetica on bone、AI 紫光。只有 brief 真正需要且能说明原因才用。
3. **Mirror test**：一个相邻 prompt 是否也会得到同一组合（配色/字体/hero 姿态/布局）？会则改一个决策。
4. **方向轮换**：连续做同类页面时避免重复同一套气质/布局/hero 姿态；记录已用方向（可用项目内 `DESIGN.md` 或简短 note），不要每次重新随缘。

### 2026 常见 AI 视觉/文案套路（默认要避开）

- **旧套路**：紫蓝渐变/glow、glass 装饰、渐变文字、Inter 默认、等大圆角卡片 + 同灰阴影、3 列等大 feature 卡、过大 H1、纯 #000/#fff、硬灰 #333 边框、黑阴影、自定义光标、emoji 当图标、div 假截图/假终端/假仪表盘、重画浏览器/手机/IDE 环境 chrome。
- **新套路（避开旧套路后容易撞上的）**：
  - 暖奶油底 + 高对比衬线 + 陶土/砖红强调（`#F4F1EA` + `#D97757` 家族）；
  - 近黑底 + 单一亮酸绿/朱红；
  - broadsheet 细线零圆角密报纸栏；
  - SaaS 卡片套件：所有内容切等大圆角卡、统一大圆角、同一柔灰阴影、渐变洗底装饰；
  - 模板 chrome：每段标题上大写 wide-track eyebrow、`A · B · C` 中点拼接元信息、`WORD — fragment` 标签、`#0B0B0B` 当黑、小数据等宽字体、按钮/链接固定加 `→`；
  - 标题里单个词斜体/变色强调、全大写小标签、无意义 `01/02/03` 编号、装饰竖排文字、滚动提示、状态点、天气/城市条、版本号页脚、装饰文本条；
  - 每段同一 fade-slide-up 入场 + 每张卡同样 hover；假精确数字（92%/4.1×/48k）、假名假头像、假 startup 名、空话动词（streamline/empower/supercharge/seamless/next-gen 等）。

> 以上不是绝对禁令：brief 明确要求（如品牌本身就是紫色/奶油衬线）时照 brief 执行；**自由轴才做选择**。

## 2. 硬底线 Hard Floor（不可豁免）

违反任一项视为未完成，先修再交付。

- **真实与素材**：不编造指标、引述、评价、Logo、案例数、客户名；**不虚构倒计时/库存/原价/折扣/销量/在线人数，不伪装广告或系统提示**；列 `real / pictures / absent` 清单，缺失证据宁缺勿造；**素材/Logo/评价/案例/肖像/字体需有真实来源与授权，不盗用参考站资产**；不用 div 假截图、假产品 UI、假浏览器/手机/IDE 框；图片槽位用真实图片/真实产品截图/真实组件，不用渐变球冒充 hero 视觉；库图/占位要标记可替换；不得用 emoji 当图标。
- **可访问性（默认 WCAG 2.2 AA 基线）**：正文/placeholder 对比 ≥4.5:1，大文本/图标/图表线/边界/focus ≥3:1；所有交互键盘可达且无陷阱、`:focus-visible` 清晰即时且不被 sticky/footer/浮层遮挡；skip-link；表单 label 在输入上方（不以 placeholder 当 label），helper/error 对比足够、错误贴字段并说明修复；触控目标至少 24px（产品目标 ≥44px）；拖拽/路径手势有按钮或键盘替代；登录不靠记忆/认知测试；不重复索要已知信息；reflow 320px（≈400% zoom）、文字 200% 缩放与间距不裁切；`prefers-reduced-motion` 有清晰静态降级且内容默认可见。
- **响应式**：320 / 375 / 390 / 768 / 1440（或项目真实断点）无横向溢出；标题带 `overflow-wrap: break-word/anywhere` + `min-width: 0`；含图网格用 `minmax(0, 1fr)`；每个多列 section 明确移动降级；桌面导航单行不掉行；按钮/CTA 桌面不换行；不强制移动端锁定滚动或吸附；表单字号 ≥16px 防 iOS 自动缩放。
- **国际化与内容极值**：日期/数字/货币/单位/时区按 locale；翻译膨胀 30–50% 不破版（按钮/导航 320px 不换行或收进菜单）；RTL 用逻辑属性（适用时）；CJK 断行/标点正确；0/1/很多、超长标题/名称/URL、极大数字、缺图/迟到/部分失败不破版。
- **性能与加载**：无项目标准时目标 LCP ≤2.5s / INP ≤200ms / CLS ≤0.1；首屏 LCP 元素与字体优先、图片/媒体预留尺寸、非首屏懒加载、长列表分页/虚拟化、重脚本不阻塞首屏；骨架与最终布局同形；慢网/离线有可读降级与重试；无 console 错误/破图/死链。
- **状态完整**：交互控件按适用覆盖 default / hover / focus / active / disabled / loading / empty / error / partial / offline / read-only；不 hover-only；不显示“加载成功”却无实际反馈的假表单/假按钮；保存/草稿/离开未保存提示/撤销窗口/冲突/防重复提交明确。
- **Token 与 Design System 一致性**：颜色/字体/圆角/阴影/间距/动效必须来自命名 Token（`--color-*`/`--font-*` 或项目等价体系），遵守已通过 Gate S 的 Foundation Contract（来源/生成物/映射/例外）；组件只消费语义 token，不在组件/页面里散落裸 hex/px/任意值/自建平行 token 层；不手改生成物；一套圆角尺度与层级体系；一个 accent 锁到底（除品牌明确双色）；见 [`design-system-and-tokens.md`](design-system-and-tokens.md)。
- **动效底线**：所有动画有 reduced-motion 降级且**内容默认可见**（不要 `opacity:0` 等触发才出现）；不动画 width/height/top/left；不使用 `transition: all`；最多 1 个 marquee/自动循环；键盘触发不播放动画。
- **文案与透明**：无 lorem ipsum/假人名/假数据；CTA=动词+对象、全页同一意图同一措辞；错误告诉问题+恢复；空状态给出行动；不出现无法兑现的绝对化承诺；**无暗黑模式**：无隐藏费用/默认勾选营销或付费/confirm-shaming/隐藏取消退订注销/误导性按钮层级；价格/计费周期/自动续费/取消方式在付款前清楚，同意可拒绝且拒绝非必要项不降级核心功能。
- **范围与真实性**：Optimize/Redesign 不动“必须保留”清单外内容；不破坏已有路由/表单字段/埋点/可访问性成果；不伪造“已验证”。

### 例外协议（Reflex 可豁免，Hard Floor 不可）

若因业务/平台/性能限制必须偏离 Reflex 默认（`modern-craft-floor.md` §3），在 Design Contract/交付说明里记录四项：**① 违反哪条规则 ② 不这么做的业务/信息代价 ③ 限定生效范围 ④ 对比度/渲染验证结果**。Hard Floor（真实与授权/不编造、可访问性、响应式底线、国际化与内容极值、性能、状态完整、Token 一致性、动效降级、文案透明/隐私/反暗黑模式、范围与真实性）**不得例外**；确需违反只能 `BLOCK` 上报并与用户重议范围。

## 3. 视觉工艺默认（Reflex：没有明确理由就改掉）

### 3.1 字体排版

- 1–2 个字体族且有明显角色区分；不为“creative/premium”反射性选衬线；反射默认字体（Inter、Fraunces、Instrument Serif、Playfair、Cormorant、Space Grotesk、Syne、DM Sans、Newsreader、Lora、IBM Plex、Space Mono 等）没有理由就换或调整。
- 字号尺度/字重对比明确；正文 16px 起、行长约 45–75ch（长文 65–75ch 较舒适，<80ch），衬线正文行高略高；行高随字体/行长/语言/对比调整；display 有性格但不靠无脑超大；tracking 不低于约 -0.04em（-0.02~-0.03 常更稳）。
- 排版细节：`text-wrap: balance` 用于标题/短居中块，`text-wrap: pretty` 用于正文防孤字；硬换行只在短语间并检查所有宽度；段落间距或首行缩进二选一不要双标；深底浅字适当增加行高/字距/字重；斜体展示字含下伸部（y/g/j/p/q）时避免 line-height 1 以下裁切；数字表格/指标用 tabular nums；只加载使用的字体字重并提供回退，避免阻塞文字与布局跳动。
- 真实文案在所有断点测试换行/孤字；heading 上方留白 > 下方。
- 禁止：标题里单 italic/变色词（除非 brief 明确）、默认全大写 wide-track 小标签/eyebrow、假 small-caps、中文伪斜体、混用字体只在单个词上强调、mono 当“技术感”装饰或全大写正文。
- 中文排版：注意中文行高/行长、中西文间距、标点避头尾、标题与正文不压缩变形；CJK 标题不要套伪斜体。

### 3.2 色彩与表面

- 4–6 个命名色角色 + 语义 token；一个 accent 锁到底；中性色偏向品牌色相（tinted neutrals），不用纯 `#fff/#000` 当默认；彩色面上次级文字由色相派生而不是灰。
- 阴影带 offset+柔 blur 且色相 tinted；不叠 0-offset 彩色光环；border 或 shadow 只选一套 elevation 语言，避免 1px border + 大软阴影的 ghost card；卡片圆角在 12–16px 左右，pill 只给小控件。
- 卡片只在真实层级/分组需要时用；不嵌套卡片；不要把所有内容都塞进同一种圆角卡。
- 避免默认紫蓝/靛蓝 glow、渐变字、装饰玻璃、侧边 3px 色条、硬偏移零模糊阴影、过饱和荧光；主题锁定，不在滚动中途随意换浅/深主题（除非有意的一次转场）。
- **多主题/多轴不做换皮同构**：切换主题必须改变约 60–85% 大面积画布/表面/墨色/材质关系（冷/暖/纸/冷雾/深墨等），不能只换 5% 按钮色；主题预览用真实画作/真实微缩样张而非线框假图；中性说明不用 warning/amber/highlight 语义色；内容标签不彩虹；圆角阶梯严格递增（内≤外，≤3 档）；边框与阴影互斥；紧凑控件防全局 round 变药丸。
- **Token 健康**：若项目 token 本身浑浊（脏灰底+无差表面+accent-faint 轨道+死灰边框+大扩散灰影叠死），优先修 token 源/主题，而不是在页面到处打补丁；不要只满足于“复用现有 token”。

### 3.3 布局与节奏

- **Hero**：最多 4 个文本元素（可选 eyebrow 或无、标题 ≤2 行、副文案 ≤20 词/≤4 行、1 主 CTA + 最多 1 次 CTA）；标题+一句话+主动作在 1280×800 / 初始视口可见；hero 顶部 padding 不把内容推到半屏以下；信任 Logo 墙放 hero 下方独立区，不塞进 hero。
- **eyebrow**：默认 0 个；最多 1 个/3 个 section（hero 算 1 个）；不要每段标题上都放小标签。
- **布局多样性**：同一布局家族全页最多 2 次；8 段页面至少 4 种布局家族；image+text zigzag 最多连续 2 次；不要 3 列等大图标卡排满全页。
- **Bento**：格子数 = 真实内容数，不留空占位格；至少 2–3 格有真实视觉变化（图/材质/色面/交互），不是全白卡文字。
- **呼吸感**：不是全局加大 padding，而是密度取舍 + 模块大小/比例变化 + 单一焦点 + 字体尺度/行长 + 容器克制（本项目 `premium-ui-reverse` 五杠杆）。
- **少装饰**：不要无意义编号 `01/02/03`（只用于真实序列/时间线）、装饰状态点、中点拼接 meta、箭头粘链接文字、图片上悬浮 pills/tags、滚动提示、天气/城市装饰条、版本号页脚、装饰文本条、右上漂浮小段解释；split-header（左大标题+右小段）默认改上下堆叠。
- **内容密度**：营销/品牌页面一屏约 80 词左右；hero 文案更短；信息型页面按任务密度，但每一屏只回答一个主要问题。
- **容器**：主容器封顶居中；1920 宽时 gutter 增长而正文 measure/grid 不无限拉宽；手机端单列/双列自然降级。
- **Clean ≠ Premium**：清掉边框汤/脏 token/状态缺陷只是地板，不是高级。若页面“哪都没坏但就是平庸/像模板/没呼吸感/没艺术感”，需要正向构图重构：明确方向/反默认 + 至少一个结构性锚点（hero 构图、模块比例/节奏、字体声音、图像/材质、signature），不能靠继续微调圆角/阴影/间距或加微装饰解决（升级路径见 `optimization-playbook.md` §4.3）。
- **现代 ≠ 堆特效 / 去传统 ≠ 破坏熟悉约定**：避免传统廉价默认（边框汤、静态理想态、hover-only、默认弹窗套弹窗、桌面硬压移动、无反馈/无状态、千篇一律卡片），通过更合理的交互形式 + 现代 craft（层级/留白/字体/材质/真实素材/状态/反馈/响应式）现代化；但标准控件、高风险确认、导航当前态、表格数字对齐、键盘/读屏/性能等必要约定要保留或用更清晰方式实现。先按 `ux-architecture-playbook.md` §6.5 选交互形式，再进入视觉。

### 3.4 素材与图像

- 先列 Material inventory：`real` / `pictures` / `absent`。物理产品/地点/人物页面必须有真实相关图片；没有就诚实占位并在交付列出替换清单，不用手绘假插画/渐变球/假截图替代。
- 产品截图用真实产品/真实可运行界面截图（或真实复刻组件）；不画假浏览器 chrome；库图不冒充客户员工/产品；真实 Logo 用真实 SVG 或为虚构品牌做简单 monogram（不要文字 wordmark 当 Logo 墙）。
- 图标用一致线宽/风格的真实图标库或手绘 SVG 几何图标；不用 emoji；不用装饰性假图/假图表（假进度条/假 sparkline/固定宽度假图表）。

### 3.5 文案（Copy-first）

- 文案先于版式：先写清事实表（真实提供的名称/数字/地点/日期/引述/图片）与 Voice card，再排布局；缺失事实不编。
- H1 点名品类+对象或具体事物（或品牌 brief 指定）；首屏包含至少一个**硬事实**（数字/地点/价格/日期，若为真）；标题命名具体事物而非空泛口号。
- 按钮/链接=动词+对象（“预订房间”“查看价目”），同一意图全页同一措辞；不用 `Submit/OK/Click here/Learn more ×5`。
- 禁止/限量：空话营销词（streamline/empower/supercharge/leverage/unleash/seamless/world-class/next-gen 等）；virtue words（actually/simply/honest/quiet/calm）；格言式 “not X, Y” 一页最多 2 次；装饰性 em-dash；假人名/假头像/假数字；过度“poetic”栏目名（Field notes/On the bench 等）。
- 错误：说明发生了什么 + 如何恢复，不道歉不含糊；空状态：邀请下一步；语气匹配品牌但平实，主动语态。
- 透明与合规：价格/税费/服务费/计费周期/试用结束后果/自动续费/取消方式在付款前可见；同意项可拒绝且不预勾选营销或数据共享；不写“100% 安全/保证收益/全网最低”等无法兑现承诺；错误不责怪用户（“你输入错了”→“请输入有效的邮箱地址，例如 name@example.com”）；营销文案中的数字/证据可核验。

### 3.6 交互状态与表单（尤其 Operate/SaaS）

- 所有按钮/输入/卡片/列表/弹层：hover、focus-visible、active、disabled、loading、empty、error（按适用）；`:active` 可有轻微按压缩放/位移反馈；按钮文字与背景对比必查（含 ghost over photo → scrim/blur/stroke）；表单 input/placeholder/focus ring/helper/error 对比都要查。
- 表单：label 在输入上方；error 在字段下方并说明修复；验证在合适时机；不用 placeholder 当 label；减少一次性认知负荷（渐进披露/合理分组）；`autocomplete`/`inputmode`/`type` 正确；允许粘贴验证码/密码与密码管理器；长表单顶部错误摘要并聚焦首个错误；不预勾选营销/付费同意；不重复索要已知信息（WCAG 3.3.7）；登录不靠认知测试/难题作为唯一方式。
- 保存与错误：区分用户输入/权限/业务规则/网络超时/系统/部分失败；保存模型（手动/自动保存/草稿）、离开未保存提示、撤销窗口、并发冲突/离线队列/防重复提交明确；错误保留用户输入并可重试。
- 内容极值：真实长标题/长名称/长 URL/大数字/0 条/很多条/缺图/迟到数据都要实际测试；不要用理想短文案掩盖溢出/换行/空态问题；i18n 文本膨胀 30–50% 同样测试。
- 数据/图表（如涉及）：数字表右对齐 + tabular-nums；图表由真实数据计算几何，不 maxed/barcode 细柱、不无轴 label；时间序列用线/面积不用柱墙；不用 3D/旋转 label/>5 片饼图；不能只靠颜色传意。
- 加载用匹配最终布局的骨架屏而非通用转圈；空状态/错误状态是设计过的；弹窗只在真的需要打断/保护焦点时用。
- Product/Operate surface 用克制 substrate：不做 grain/vignette/巨型 hero/hero engine；密度、可读性、一致 shell、反馈动效优先。

### 3.7 动效（Motion）

> 本节的“防 slop 底线”只回答“什么不该做”；**把连续性做出来**（反馈/连续性/编排三类职责、路由/视图/浮层/列表/展开/主题/滚动、Motion Plan、Gate M 判据）见 [`motion-and-choreography.md`](motion-and-choreography.md)。**克制 ≠ 静止：结构连续性（路由/视图/浮层/主题/列表/展开）是必需项，不得以“一页一个 authored moment”为由删掉。**

- **三类职责先分清**：**反馈**（按压/开关/校验/加载→内容/计数，必需，≤100ms 第一反馈）、**连续性**（路由/视图/Tab/浮层/列表/展开/主题/共享元素，必需，硬切即 Hard failure，不占 authored moment 预算）、**编排**（首屏分段揭示/滚动节拍/签名交互，有预算：每视口 ≤1 个或静止）。
- **Frequency Gate**：低频（每周/月）可表达；偶发（每天）微妙快速；高频（每天数百次）瞬切/无动画；键盘触发不动画。**但“瞬切”只指无位移的即时状态变化，不等于没有 enter/exit 的硬切浮层或路由空白闪断。**
- 时长按语境：Product/Operate <300ms（约 180ms 理想）；生产级打磨 200–500ms；创意/儿童/展示类服务效果，不硬套上限；**exit 比 enter 更快更小（约 60–80%）**。
- 只动 transform/opacity（必要时 clip/mask/filter 且保持流畅；颜色/背景过渡走语义令牌；展开折叠允许 grid 行高）；缓动偏 ease-out/spring，不用 linear/power1.out 做入场；从已可见默认状态动画，不把内容初始藏为 `opacity:0`。
- 一页一个 authored moment（或更少），不要每段同一套 fade-slide-up + 每卡 hover；指针效果限 `hover:hover and pointer:fine`；同页 ≤1 个 marquee；滚动动画用 IntersectionObserver/CSS scroll-timeline 等，不每帧监听 scroll；减弱动态偏好下定格为完整静止构图（不是空白）。
- 动画要能说出目的（反馈/空间连续/层级/故事），否则删掉。
- **状态变化不能“瞬切”**（Motion gaps 也很廉价）：条件渲染/换 tab/toggle 内容/加载→内容/展开折叠/设置面板/路由/视图/浮层/主题应平滑过渡；exit 比 enter 更克制（更小位移/更快）；dropdown/popover 从触发器方向展开（transform-origin 对齐来源）；动画应可中断（优先 transition/tween 可重定向，不靠不可打断 keyframes）；hover 过渡约 150–200ms，按压态有轻微 scale/位移；入场别从 `scale(0)`（从 0.9+ 起）；工具提示第一次可延迟+动画、后续即时；删除不必要动画与减少 less 动画也是同等能力；性能上不每帧写 CSS 变量驱动拖拽、`will-change` 仅用于确实会动画的元素、拖拽/滑动关闭用速度阈值而非纯距离。
- **主题/明暗切换**：用 View Transition 交叉淡化或 scoped 颜色过渡（约 200–320ms），**不要 `* { transition: none !important }` 造成硬闪**；切换不重播内容入场、不重置滚动。
- **浮层与列表**：浮层必须同时有 enter/exit（presence 或 `@starting-style` + `allow-discrete`）；列表筛选/增删用 FLIP，只让新增项小幅 stagger（≤6 项），不要整表重播入场；删除撤销条出现/消失都要有过渡。
- **滚动叙事**：首屏编排内容默认可见；分区揭示用 `animation-timeline: view()`/IntersectionObserver 且未支持时完整可见；scroll-spy 高亮当前分区；不 scroll-jacking、不强制吸附（尤其移动端）。
- **2026 动效 slop 指纹（高频/统一出现即廉价）**：状态圆点/徽章/CTA 无限 pulse/glow/breathe；所有入场统一 blur；所有卡片/图片 hover scale(1.05)；每个列表 stagger 入场；下拉/菜单/toggle/弹窗等工具型交互用带 bounce 的弹簧；≥4 个不同组件用同一套 fadeInUp；给静态标题/正文/导航加入场动画。单次有意图使用可接受，成片统一出现就是套路。
- **反向 slop**：路由/视图/浮层/主题/列表/展开全部硬切；只有入场没有退场；条件渲染直接替换；滚动揭示导致内容初始不可见；`prefers-reduced-motion` 下白屏；动效令牌定义了却无消费者（死令牌）。
- **动效审查优先级**：Critical（缺 reduced-motion / 内容默认不可见 / 动画 width/height/top/left / 高频或键盘触发仍做位移 / 路由·视图·浮层·主题·列表硬切 / 条件 UI 缺过渡 / 无退场）→ Important（exit 比 enter 抢戏、从 scale(0) 起、默认 CSS easing、transform-origin 错位、无必要动画覆盖列表、死令牌）→ Context-dependent（>300ms 时长看场景，创意/展示可更长）→ Nice（光学对齐、oklch 渐变、细节打磨）。常用微交互时长/缓动参数参考表见 [`surface-component-playbook.md`](surface-component-playbook.md) §2.8（可按品牌/语境微调；reduced-motion 下即时/静止）。

## 4. 交付前验证门禁（Implement；Prompt-only 看 Gate 4 的 B2-P 说明）

- **Gate 0 · Promise kept**：把 Design Read / `You'll see:` / 方向计划逐条对照成品；缺失项是 P0；做不到的要明说重协商，不能静默降级。
- **Gate 1 · It actually renders**：所有本地 `href/src/url()` 指向存在的文件；CSS/JS/图片/字体加载；无 console error / 404 / 破图；若未打开浏览器查看，明确说“未实际查看渲染”，不声称已验证。
- **Gate 2 · Floor, Responsive & A11y**：在 320 / 375 / 390 / 768 / 1440（或项目断点）实际查看：无横向溢出、无文字/图片遮挡、hero 首屏 CTA 可见、多列已降级；仅键盘走完主任务、Tab 焦点可见且不被 sticky/footer 遮挡；读屏抽查表单/错误/弹窗/动态状态；200% 缩放 + 320px reflow（≈400% zoom）与文本间距不裁切；reduced-motion 下内容完整可见；表单/按钮/卡片状态齐全；对比度实测合格；内容极值（超长/0/很多/缺图/迟到）与 locale 文本膨胀不破版；慢网/离线有可读降级。
- **Gate 2.5 · 核心聚焦测试（Focus Check）**：真实渲染下 3 秒内第一眼是否落在主焦点对象而非装饰/次要卡？唯一主 CTA 是否首屏可见？眯眼/去装饰后层级仍成立？是否存在等权平铺卡片/字段墙或多个竞争 CTA？任一失败 → 不做 Gate 3/4，直接回退重排；不允许用加装饰补救。
- **Gate 3 · 反廉价与诚实 30 秒自检**：
  1. 能说出这个页面避开的“行业默认”是什么吗？
  2. 一个 accent 全页锁定吗？
  3. eyebrow 数 ≤ ceil(sections/3)（默认 0）吗？
  4. 布局家族 ≥4（长页）/同家族 ≤2 次吗？
  5. 有真实素材/真实事实吗？没有编造吗？
  6. 声明要做的动效真的做了且流畅，reduced-motion 有静止构图吗？
  7. 文案干净（无空话/假名/假数字/em-dash 装饰）吗？
  8. 按钮/placeholder/焦点/表单对比 AA 吗？
  9. 图表/数据是真实计算、轴 label 完整吗？
  10. 是否透明、无暗黑模式（无虚构倒计时/库存/折扣/评价、无默认勾选、无隐藏费用/取消、无 confirm-shaming）？
  11. 内容极值/国际化膨胀/200% 缩放/键盘与读屏都检查过吗？性能（LCP/INP/CLS、字体图片加载、无布局跳动）无阻断问题吗？
  12. 定义型/结构型内容（规范 / 规则 / 参数 / 清单 / 设置 / 表格 / 状态 / 活动流）是否做过 Region Inventory（`content-type-routing.md`）并按所在 Surface 选对形态？Persuade / Experience 有没有退化成两列 `dl` / 三线表格平铺且未标 `plain-by-intent`？Operate 是否可扫描、可定位、带状态？Read 是否便于查阅而不是为装置而装置？
  > 任一“否”视为未完成。
- **Gate 4 · 独立 Visual Reviewer Gate B2（Visual Craft & Render Gate，PASS/REWORK/BLOCK）**：按 [`ux-architecture-playbook.md`](ux-architecture-playbook.md) §9.5 与本文 §5 UI / Visual Gate Rubric，由独立 Visual Reviewer（fresh-context subagent / 新会话 / 明确只读评审模式）复查真实成品；只给 UX Contract/Focus Contract、Direction Plan、Motion Plan、页面/截图/渲染证据、清单，不给 Builder 自我解释。输出 `PASS / REWORK / BLOCK`：REWORK 列 hard failures + 证据 + 具体修正 + 返工范围回 Stage 2/3 或实现；同一 Gate 最多 3 轮，仍不过则 BLOCK 上报用户；未看真实渲染不得给 Gate B2 PASS；Reviewer 须逐项给证据并主动尝试至少 1 个失败场景（空/长/错/慢/权限/键盘/窄屏/暗黑模式）；**动效连续性按 `motion-and-choreography.md` §8 逐项实测**。多页项目逐页过 B2 才进下一页。Builder 先跑 Gate 0–3 自查减少往返，但不能自审自过。
- **Prompt-only · Gate B2-P（规格评审）**：不跑真实渲染；由独立 Visual Reviewer 按 `ux-architecture-playbook.md` §9.5 B 审提示词包/Foundation Contract/UX Contract/Focus Contract/Direction Plan/验收清单是否自洽可执行、是否覆盖焦点/方向/真实内容/状态/真实场景/i18n/WCAG 2.2 AA/性能/透明无暗黑/Token 映射/不绑定框架类名色值；PASS 必须标注“**规格通过，未渲染**”并附执行后真实渲染 Gate B2 验收清单，不得冒充成品已验证；REWORK 回 Stage 1/2/3，3 轮仍不过 BLOCK。
- **交付说明**：列出实际验证过的宽度/交互/未验证项；Audit 模式只读不改文件。

## 5. UI / Visual Gate Rubric（视觉方向与工艺门禁，供 Visual Reviewer B1/B2 及 Prompt-only B2-P 来源参考使用）

> B1 审“方向方案是否专业可行”，B2 审“真实渲染是否达到方向与工艺标准”；B2-P 审“Prompt-only 规格是否自洽可执行”（结论标注未渲染）。任一 hard failure → `REWORK` 回对应阶段；≥3 轮仍不过 → `BLOCK` 上报。UX 门卫（Gate A）与 Visual 门卫（B1/B2/B2-P）分开，不要把 UX 通过当成 UI 自动通过。

### 5.1 视觉方向与艺术指导（B1/B2 均查）

- **方向清晰且贴合主题/品牌/受众/Surface**：能说出艺术概念、气质与取舍；不是“高级/简洁/现代”空词；方向来自产品/主题/材质/受众，不是套行业或 AI 默认。
- **反默认**：两遍式反默认/两高度检查/Mirror test 有记录且改掉至少一处通用项；无 2026 AI 套路（奶油衬线+陶土、近黑+酸绿、等大卡片套件、每段 eyebrow/中点 meta/装饰箭头等），除非 brief 明确要求。
- **焦点与签名**：方向支撑单一主焦点与至少一个可记忆 signature/视觉装置；重点不是装饰数量，而是克制的视觉秩序。
- **真实内容/国际化/性能可行 + 透明**：方向能容纳 0/1/多、超长内容、缺图/迟到图、文本膨胀 30–50%、200% 缩放/320px reflow 与性能预算（字体/图像/首屏）；定价/CTA/取消/同意路径清晰透明，不含暗黑模式。
- **Surface/品牌边界**：Portal 可表达、Operate 任务优先；共享品牌 DNA 但分壳层/密度/动效；未把旧模板/参考站皮肤当方向。

### 5.2 色彩系统

- **角色与层级**：4–6 命名色/语义 token 角色清楚（底/面/主文字/次文字/强调/状态）；中性色与表面有层级差；不是全页同一灰白/浑浊灰底。
- **单一强调**：一个 accent 全页锁定（或受控双色）；没有中途 accent drift/彩虹标签/所有按钮都强调；语义色诚实（danger/warning 只表真实错误/风险；中性说明不用警告黄/amber）。
- **对比与可读**：正文/placeholder ≥4.5:1，大文本/边界/focus ≥3:1；按钮/表单/图片上文字/placeholder/focus ring 实拍检查；非颜色线索具备。
- **配色气质**：色彩和谐且符合方向（温度/饱和度/明度关系），避免过饱和/俗套紫蓝 glow/渐变字/廉价彩色阴影；明暗/多主题分别验证且改变大面积画布/表面/墨色关系，不是只换按钮色。
- **色觉与同时对比**：不仅靠颜色/位置传意；灰度或色弱模拟下状态/图表仍可区分；避免高饱和相邻色振动、低对比 tinted 小字、纯色面上派生灰字失衡。
- **实现一致**：组件不散落裸 hex/不拼凑 Tailwind 默认色；主题/表面/阴影使用语义 token。

### 5.3 字体系统

- **选择有理由**：1–2 字体族角色明确（display/body/label/meta/data）；没有反射默认字体（Inter/Fraunces/Instrument Serif/Playfair/Cormorant/Space Grotesk/DM Sans 等）而无品牌/场景理由；衬线不是“creative”反射。
- **尺度与层级**：字号/字重/行高/字距阶清楚，标题/正文/标签/元数据一眼可辨；不靠所有元素加粗/变色；展示标题不靠无脑超大；正文 16px 起、行长约 45–75ch（长文 65–75ch）、行高随语境。
- **真实渲染**：真实文案中无孤字、溢出、截断、挤压；`text-wrap: balance/pretty` 合理；标题最多 2 行（hero）；中英混排/标点/中文无伪斜/斜体下伸部不裁切；数字表格/统计用 tabular nums。
- **细节**：标题上方留白 > 下方；卡片 CTA 底对齐；价格表基线对齐；字体加载/fallback 不阻塞文字、不造成明显 CLS；图标/文字光学对齐（1–2px 补偿）。
- **国际化与缩放**：日期/数字/货币/单位/时区按 locale；翻译膨胀 30–50% 与超长文案不破版、不截断关键内容；200% 缩放与文本间距覆盖不裁切；中文标点避头尾、中英混排间距；数字/货币格式统一。

### 5.4 间距、布局与节奏

- **间距体系**：使用统一尺度（如 4/8px 基准或项目 token）；同角色内边距/按钮高度/卡片 padding 一致；不是随手值；组内紧、组间松，标题上方留白 > 下方；大变间距明显 > 组内（约 ≥2:1）。
- **层级与比例**：主次焦点/模块大小比例/密度有张弛；不是等大卡片/等权字段/等宽区块平铺；bento 格数=内容数、无空格；布局家族多样（长页 ≥4，同家族 ≤2 次）；组件/页面不是模板套娃。
- **区域衔接**：相邻区块有明确过渡（留白/背景带/细线/色彩材质切换/吸顶/节奏停顿）；全页不是每段同一 padding + 同一种 header；转场不盖正文/不拖慢阅读。
- **容器与对齐**：主容器 max-width/gutter 合理；卡片只在真实层级/独立交互时使用；无嵌套卡/边框汤；网格列对齐、边缘对齐、光学对齐；多列在窄屏显式 collapse。
- **视觉重量与平衡**：页面上下/左右视觉重量均衡，或按意图做明确的不对称；主焦点重量明确，不是靠堆装饰；边缘/基线/价格数字/按钮文字对齐，CJK 与图标光学居中（1–2px 补偿）；留白有节奏变化而非全页均匀。
- **呼吸感**：由密度取舍+比例变化+单焦点+字体尺度/行长+容器克制实现，不是全页统一放大 padding。

### 5.5 表面、材质、图像与细节

- **表面层级**：画布/表面/浮层层次清楚；边框与阴影互斥（不高可见边框+大扩散灰影叠死）；阴影带 offset/柔 blur/tinted；圆角阶梯严格递增且内≤外、≤3 档；紧凑控件显式 8–10px 圆角防全局 round 变药丸。
- **材质一致**：玻璃/磨砂/纸感/grain/vignette 仅功能性与主题匹配且克制（仅固定 pointer-events-none 层，reduced-motion 静止）；不盖正文/不套整屏长滚动；Operate/Utility 不做装饰背景与环境动效。
- **图像艺术指导**：真实图片/产品截图/真实组件，非 div 假截图/假浏览器/渐变球/假插画；裁切比例/光线/色调/主体焦点统一；素材 `real/pictures/absent` 诚实、无编造；库图/占位明确标注；图标风格/线宽/尺寸统一，无 emoji 当图标；Logo 真实/合理 monogram。
- **细节/质量**：无破图/死链/错位/复用样式覆盖 bug；hover/selected/focus 不抖动布局；布局无 CLS；DOM/动画不造成卡顿；素材缺失/慢网加载时预留尺寸、有占位/alt 回退，不突然塌陷或顶开按钮。

### 5.6 交互状态与动效的视觉表现

- **状态可见**：default/hover/focus-visible/active/disabled/loading/error/success/empty 等按适用有清晰视觉区分；focus ring 即时可见≥3:1；按钮/表单/placeholder 对比达标；loading 用匹配布局的骨架或保留宽度；empty 有设计、非空白死区。
- **hover/press**：hover 反馈克制且有区分（不是每个卡片同款 scale）；hover 只在 pointer:fine 设备生效；press 轻微按压/位移；hover 不导致布局跳动；核心操作显式可见/键盘可达，不 hover-only。
- **动效质量与连续性**：有目的、单一 authored moment/页面节奏；频率门/语境时长（Product 180–300ms 细节；展示可更长）；只动 transform/opacity（+颜色、disclosure 行高）；缓动 ease-out/spring 非 linear/power1.out；无 slop 指纹（pulse 状态点、全页 blur-in、全卡 hover scale、stagger-spam、utility bounce、统一 fadeInUp、给静态文本/导航加入场）；**路由/视图/Tab/浮层/列表/展开/主题无硬切、exit 存在且短于 enter、共享元素/持久壳层策略、条件渲染/tab/toggle 平滑过渡；滚动揭示内容默认可见、scroll-spy 正常、无 scroll-jacking；主题切换交叉淡化不硬闪；动效令牌真实被消费、无死令牌；reduced-motion 内容默认可见/等价静态构图**（详见 `motion-and-choreography.md` §8）。
- **性能感知**：动画流畅、滚动不卡顿、拖拽跟手、无每帧 scroll 回调/过度粒子/大面积 blur。

### 5.7 响应式、多主题与可访问性

- **多宽度真实渲染**：320/375/390/768/1440（或项目断点）实际截图/检查；无横向溢出/遮挡/文字截断/层级塌陷；hero 标题+一句话+主动作首屏可见；移动端按钮/导航不换行（320 起）或已收进菜单；触控目标 ≥24px（目标 44px）；safe-area/responsive 重排而非缩小桌面；表单字号 ≥16px 防 iOS 自动缩放；虚拟键盘/横屏时输入与主 CTA 不被遮挡。
- **内容极值/国际化**：真实 0/1/很多条、超长标题/名称/URL/邮箱、极大数字、缺图/破图/迟到/部分失败、locale 文本膨胀不破版；RTL/CJK 断行/标点正确（适用时）；日期/货币/单位符合 locale。
- **多主题/明暗**：分别检查对比/层级/品牌识别/状态/图像；不是反色或只换按钮色；主题预览不用线框假图。
- **可访问性视觉与 WCAG 2.2 AA**：键盘全程可达、无陷阱、`focus-visible` 即时可见且不被 sticky/footer/浮层遮挡；skip-link；语义/标题层级正确；读屏/ARIA 状态可播报；reduced-motion 生效；非颜色线索；200% 缩放 + 320px reflow（≈400% zoom）与文本间距不裁切；拖拽有替代；登录不靠认知测试；对比度实测（非估算）。

### 5.8 一致性、反廉价与裁决

- [ ] **与 Direction Plan/UX Contract 一致**：实现没有为了视觉改坏 IA/流程/交互形式/内容；保护项/品牌资产/Token 未破坏。
- [ ] **信任/透明**：无虚构倒计时/库存/折扣/评价；价格/费用/计费周期/自动续费/取消方式/隐私同意清楚可见；无默认勾选、隐藏取消、confirm-shaming、误导性按钮层级。
- [ ] **反廉价 30 秒自检**：能说出避开的行业默认；单 accent；eyebrow/布局家族；真实素材/事实；动效真实且降级；文案干净；按钮/表单对比；图表真实；无 2026 AI tells；无边框汤/套娃/脏 token/多主题换皮。
- [ ] **核心聚焦**：真实渲染 3 秒/眯眼/去装饰测试通过；主焦点/主 CTA 唯一且明确。
- **裁决**：全部 hard criteria 满足 → `PASS`；有 hard failure → 列证据/修正/返工范围 → `REWORK`；需要用户输入/方向矛盾/3 轮仍不过 → `BLOCK` 上报。审美偏好只作 P1/P2 建议，不伪装硬失败。

### 5.9 性能、加载与技术质量

- **首屏与加载质量**：LCP 元素（hero 图/主标题/首屏数据）优先加载且不被 JS 延迟渲染；字体加载策略与回退明确；图片/视频/嵌入组件有宽高或 `aspect-ratio` 预留尺寸，无 CLS 跳动；折叠下图片/重组件懒加载；骨架与最终布局同形、不闪烁不推挤。
- **交互响应**：INP 达标；重任务不阻塞主线程（分片/延迟/Worker 适用时）；无每帧 scroll 回调/大面积 blur/过度粒子；长列表分页或虚拟化；拖拽跟手。
- **降级与稳定**：慢网/离线/超时/部分失败有可读降级与重试；错误不丢输入；无 console error、404、破图、死链；第三方脚本不阻塞首屏与主任务；不因迟到数据/字体替换导致按钮/表单位移。
- **证据**：交付注明实际测过的路径/宽度/设备/网络条件与未验证项；不声称未测的性能分数；性能预算（LCP ≤2.5s / INP ≤200ms / CLS ≤0.1 或项目值）未达成需说明原因与影响。
