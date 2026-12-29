# 核心设计点：31 个现代高级 UX/UI 母题与具象化清单

> **使用时机（UX-first，辅助不是驱动）**：先按 `ux-architecture-playbook.md` 完成用户任务、内容、IA/导航、页面组织、交互形式、任务流与状态并输出 **UX Contract**，再按 `modern-craft-floor.md` 定视觉方向；**这之后**才用本文件 31 母题做具象化/防漏与视觉/交互辅助。**当某个功能/区域不知道“怎么设计”时，可把它当辅助参考字典查（不是每步必读）**。设计点不能决定 IA/交互形式/任务流，也不能反向改坏 UX Contract；冲突时 UX Contract 优先。每次只选 4–8 个相关点，不要把 31 个全做。
>
> **定位**：高级参考站可以被逆向成提示词并复刻，但那停留在“复制表皮”。本项目沉淀的设计点不是模板库，而是**让 AI 在设计/优化时把发散问题具象化、避免漏项的 31 个思路锚点（辅助）**。  
> **与 187 卡的关系**：这 31 个是跨领域、跨页面形态的“母题/思考维度”；`references/design-points/` 下的 187 张提示词卡是它们的**领域变体、构图实例和提示词底料**。不要用 187 张卡硬套页面；先用 31 个母题确定“这次要解决什么、需要哪些正向设计动作”，再按需从 187 卡找变体与提示词参考，最后翻译成目标业务。  
> **为什么需要它**：AI 自由发挥时容易漏掉边距/填充、区域衔接、hover 手感、留白节奏、焦点、字体声音、状态等；这 31 点把这些容易发散的东西变成可逐项确认的具象清单。
> **轴的区别**：01–30 是**工艺维度**（做得好不好）；31 是**内容类型反默认**（这个区域该用什么形态）。按内容类型选形态、写 Region Inventory 与无卡兜底，见 [`content-type-routing.md`](content-type-routing.md)。

### 跨领域复用原则（不按行业/领域设限）

- 这 31 个设计点按**用户任务 / 认知问题 / 交互机制**组织，不按行业分类；187 张变体卡已清洗为纯 UX/UI 提示词与角色占位（不含来源品牌、行业名词、示例文案或虚构数据）。任何机制只要目标场景存在同类任务/认知问题、内容与状态量匹配，都可以跨领域复用。
- **可迁移机制示例**（均为通用 UI 机制，不绑定任何来源行业）：
  - 编号明细表 / 凭证式信息块 → 计费明细 / 发票 / 报销 / 订阅管理；
  - 图版墙 / 画廊 / 拖拽看片 → 素材库 / 审核队列 / 校样对照；
  - 编辑宣言 / 长文排版 → 文档首页 / 更新日志 / 帮助中心 / Onboarding；
  - 前后对比滑块 → 数据变更对比 / 版本对照 / 方案 A/B；
  - 存根 / 计时器 / 日历 / 进度路径 → 预约 / 审批 / 任务流 / 权益 / 版本里程碑；
  - 3D / 等轴测 / 手绘微注作为视觉母题 → 数据架构图 / 流程说明 / 品牌插画语言（按 Surface 与性能预算降级）。
- **正确做法**：保留机制与结构比例/交互逻辑，把所有内容角色占位（标题词/主视觉/数据指标/证言/列表/表单/页脚等）替换成目标项目的真实内容与语义 token，按当前 Surface 调整密度、装饰与动效强度；不照搬任何来源案例的文案、品牌、行业名词或示例数据。

## 使用方式（仅在 UX Contract 与视觉方向确定后；每次只选 4–8 个相关点）

0. **先确认前置**：已完成 `ux-architecture-playbook.md` 的 UX Contract（任务/内容/IA/页面组织/流程/状态），并已按 `modern-craft-floor.md` 定下视觉方向。若 IA/流程还没定，先回去做 UX，不要用设计点替页面做决定。
1. **UX Contract / Direction Plan 已定方向**：设计点只做辅助具象化，从 01–31 中选 4–8 个相关母题（视觉/空间/交互/状态/响应式等），不反向改 IA/任务流。
2. **过一遍 31 点，标记 核心 / 支持 / 不适用**：按目标 Surface（Persuade / Experience / Operate / Read）与病灶选 4–8 个核心点；其余明说不适用，避免漏项也避免堆砌。
3. **写“具象化决策卡”**（可直接放进提示词/设计契约）：
   ```text
   本次选用的核心设计点：[编号+名称，4–8 个]
   主焦点与 signature：[是什么/在哪/为什么]
   空间：内边距/区块间距/模块比例/最大宽度/留白节奏 = [具体]
   区域衔接：每两个相邻区块如何过渡（留白/背景带/细线/材质/吸顶过渡）= [具体]
   字体：字体角色/字号尺度/行长/行高/标题处理 = [具体]
   色彩/材质：底色/表面/单一 accent/边框与阴影策略/图像材质 = [具体]
   交互：hover/press/focus/active/loading/error/空状态/滚动或拖拽手感 = [具体]
   移动端：320/375/390/768 如何重排、隐藏、降级 = [具体]
   明确不做：[避免的套路/不适用点]
   ```
4. **按需查 187 卡**：只为已选核心点找 1–2 张最贴近的变体卡做提示词底稿；卡片是纯 UX/UI 提示词与角色占位，必须把角色占位映射为目标项目真实内容、把语义色/材质映射为目标设计系统，不照搬任何来源案例或行业表皮。
5. **验证**：方向/反默认 → 31 点具象决策是否真的落成 → 真实渲染（桌面 + 320/375/390/768）→ Gate 0–4。

## A · 方向与构图（01–05）

### 01 · 单一主焦点与视觉锚点
- **思路**：一个视口/区域只允许一个最强视觉或信息锚点；其余元素在体量、对比、位置上明确退让，让用户 3 秒知道看哪里、做什么。
- **具象关注点**：主标题/主图/主产品/主动作/核心数字哪一个是第一眼锚点；主次体量比（≥2:1）；辅助元素的灰度/字重/尺寸退让；单屏不同时出现两个竞争主 CTA。
- **参考变体**：`goodgarms-centered-opposing-hero`、`daylight-interrupted-manifesto`、`studioloop-diagonal-conveyor`、`provence-serif-editorial-hero`。
- **避坑/验收**：每段都像重点=没有重点；首屏堆满 badge/卡片/CTA；删掉装饰后焦点消失。

### 02 · 主题/材质驱动的艺术方向（反默认）
- **思路**：气质从产品/主题/材质/场景里长出来，而不是套行业默认模板或当前 AI 流行套路；先定方向、再定皮肤。
- **具象关注点**：写 Direction Plan（4–6 命名色、字体角色、布局概念、3 条独有原则）；做两高度反射检查（行业能猜到？行业+反例也能猜到？）；明确“反参考”（不要像什么）；选择真实材质母题（纸/墨/印刷/木石/玻璃/金属/胶片/建筑/织物/数字原生）。
- **参考变体**：`provence-serif-editorial-hero`、`wrapped-cutting-mat-leather-hero`、`statehouse-shixia-wax-binder-hero`、`cult-folia-stencil-masthead`。
- **避坑/验收**：只有换色没有观点；把“高级”等于奶油衬线/金色；照搬参考站品牌材质却没有与目标产品关系。

### 03 · 比例与尺度张力
- **思路**：高级感常来自大胆但对位的尺度对比，而不是所有元素中等大小；用大与小、疏与密、重与轻建立节奏。
- **具象关注点**：展示字 vs 正文 vs 元信息的尺度差；大数字/小标签、超大标题/短句、疏朗留白/紧凑数据、模块大小/跨列；标题最多 2 行、正文 45–75ch；避免“所有东西都 14–16px 或全加粗”。
- **参考变体**：`northeasttomato-condensed-hero-marquee`、`longeva-serif-stat-hero`、`goodgarms-centered-opposing-hero`、`lxl-nightbreeze-split-hero`。
- **避坑/验收**：只靠无脑放大 H1；层级全靠加粗/变色；比例差 <1.5× 导致视觉扁平。

### 04 · 非对称与张力构图
- **思路**：打破默认居中/等分/左右对称，用偏移、分屏出血、倾斜、叠压、错落、对角或超大留白制造现代张力。
- **具象关注点**：非对称列宽（如 5/7、1.78:0.92）、错位/错落高度、跨缝字标、斜切/倾斜、边缘出血、叠压图层、对角传送带、负空间偏移；确保移动端重新收束为可读单/双列。
- **参考变体**：`lxl-nightbreeze-split-hero`、`draftr-mozhu-atmospheric-triptych-hero`、`ecomission-chaosheng-split-mint-hero`、`markfolio-yanzhi-asymmetric-mosaic`。
- **避坑/验收**：为了不对称而歪斜、信息被裁/难读；桌面有张力但 390px 挤爆/遮挡；全页每个区都歪=没有节奏。

### 05 · 签名时刻与可记忆装置
- **思路**：一页至少有一个只属于这个产品/主题的 memorable moment/装置或视觉母题，其余地方克制地把舞台让给它。
- **具象关注点**：签名可以是交互（实时操作/对比滑块/拖拽/折纸/旋转透镜/替换字母）、材质（真实纸张折角/活页/火漆/票据撕口）、排版（跨缝字标/镂空刊头）、图像（圆拱切图/微缩样张/实物传送带）；只做一个主 signature，并有清晰焦点/still 状态。
- **参考变体**：`trevornoah-curled-paper-card`、`crevo-jizhen-together-orb-footer`、`daylight-glare-wipe-comparator`、`kite-canvas-agent-selection-window`、`dermato-yingmu-radial-lens-hero`。
- **避坑/验收**：签名只是装饰贴纸、不服务产品/内容；多处抢戏；动效只是循环炫技；没有 reduced-motion/静态构图。

## B · 空间、节奏与布局（06–10）

### 06 · 呼吸感五杠杆
- **思路**：“没呼吸感”不是 padding 太小，而是密度/比例/焦点/排版/容器五件事没取舍。
- **具象关注点**：① 内容密度取舍（删/折叠/分组）② 模块大小与比例变化（避免等大卡片阵）③ 单一明确焦点 ④ 字体尺度与行长（measure）⑤ 容器克制（去套娃框、减少无意义装饰）。空间比例：大区块间距明显大于组内间距（约 ≥2:1）。
- **参考变体**：`goodgarms-borderless-value-matrix`、`provence-serif-editorial-hero`、`daylight-interrupted-manifesto`。
- **避坑/验收**：只把间距全放大一倍；留白很大但仍无焦点/全是同尺寸卡片；正文行长过宽。

### 07 · 边距·填充·间距节奏
- **思路**：内边距/外边距/元素间距/区块间距/最大宽度要有统一且有张力的尺度体系，不是随手数值。
- **具象关注点**：4 或 8px 基准尺度（space-1/2/3/4/6/8/12…）；容器 max-width 与 gutter（1920 只增 gutter 不无限拉宽）；卡片/面板内边距一致；组内紧、组间松；标题上方留白 > 下方；按钮/输入统一基准高度；响应式下缩间距但不缩字号层级。
- **参考变体**：`goodgarms-borderless-value-matrix`、`longeva-hengdu-editorial-hero-about`、`freshfold-pricing-ledger`、`daylight-interrupted-manifesto`。
- **避坑/验收**：同类模块 padding 不一致；全页一个等大 padding 反复用；间距不在尺度上；金句都靠留白堆却不分组。

### 08 · 区域衔接与段落转场
- **思路**：区块之间不能只是“下一个模块开始”，要有过渡语汇：留白、背景带、细线、色彩/材质场景切换、共享母题、粘性过渡、章节节拍，让阅读动线连贯且有起伏。
- **具象关注点**：相邻区块关系（承接/对比/停顿/升级）；转场手段（留白/细线/背景色带/色块/波浪/羽化/材质延续/轻度粘性/滚动桥）；全页节奏（静→动→静，密→疏）；页头/页脚与正文交接；避免每段同一 padding + 同一 header 模板。
- **参考变体**：`freshfold-steps-bento-areas`（跑马灯→波浪带→Bento）、`brightpath-shiyue-star-pastel-reviews`（评语→纸飞机/波浪页脚）、`dermato-suyou-feathered-bottle-footer`（羽化融底过渡）、`hazel-chenmo-scroll-unblur-manifesto`。
- **避坑/验收**：所有区都贴同一种上下 padding/同一种 header；区块像不同模板拼贴；转场盖住正文或拖慢阅读；移动端转场失效。

### 09 · 分组与容器克制
- **思路**：同一块内容只用一种分组手段（留白 / 微弱表面色差 / 发丝线），容器服务于层级而不是装饰；减少 border soup、套娃卡、无意义描边。
- **具象关注点**：组内 proximity、组间留白；卡片只在需要真实 elevation/独立交互时使用；不嵌套卡片；边框退让、发丝线/表面差替代重描边；阴影与边框互斥；统一圆角阶梯；卡片内部元素对齐。
- **参考变体**：`goodgarms-borderless-value-matrix`、`hazel-chenmo-borderless-era-works`、`freshfold-pricing-ledger`、`cabino-baiya-dark-slate-glass-amenities`。
- **避坑/验收**：边框汤/双层套框/圆角盒中盒；所有内容都变成等大圆角卡；分割线比正文抢眼；容器让页面变窄且碎。

### 10 · 布局家族多样性与 Bento/栅格节奏
- **思路**：页面需要不同布局家族接力（全宽、分栏、错落、Bento、画廊、时间线、横向带、粘性叙事等），而不是把同一种“三列卡片”重复到底。
- **具象关注点**：同布局家族全页 ≤2 次（建议）；长页 ≥4 种布局家族；模块按内容角色变尺寸/跨列；Bento 格数=内容数、2–3 格有真实视觉变化、不留空格；zigzag image+text 不连续超 2 次；移动端每个多列显式 collapse。
- **参考变体**：`ysabella-dense-chroma-bento`、`dermato-yingmu-raw-grade-bento`、`ui8-featured-mosaic-hero`、`markfolio-yanzhi-asymmetric-mosaic`。
- **避坑/验收**：全页 6 段三列等大卡；Bento 全是白底文字卡/留空占位；模块没有主次体量差。

## C · 字体、色彩、材质与图像（11–15）

### 11 · 字体人格与清晰字阶
- **思路**：字体是品牌/内容的声音，不是中性送货车；清晰角色尺度让层级一眼可辨。
- **具象关注点**：1–2 个字体族（角色明确）；标题/正文/标签/数据/元信息角色尺度；正文 16px 起、45–75ch、行高随语境；展示大标题微负字距、字重/宽度选择；`text-wrap: balance/pretty`；中英混排/标点/伪斜体；避免反射默认字体（Inter/Fraunces/Instrument Serif/Playfair/Cormorant/Space Grotesk/DM Sans 等无理由时）。
- **参考变体**：`provence-serif-editorial-hero`、`cult-folia-stencil-masthead`、`longeva-hengdu-editorial-hero-about`、`goodgarms-centered-opposing-hero`。
- **避坑/验收**：标题靠一张超大号吓人；字号/字重层级模糊；全是同一种字体同字重；标题单字斜体/变色强调；中文伪斜/孤字。

### 12 · 色彩角色、单一强调与多主题
- **思路**：颜色是系统：底/面/文字/辅助/单一 accent/语义色有固定角色；强调色全页锁定，不靠彩虹或紫蓝 glow 制造“设计感”。
- **具象关注点**：4–6 命名色 token；中性色偏品牌色相；accent 全页一致（≤1，或受控双色）；语义色（danger/warning/info/success）诚实且带文字/图标而非仅颜色；对比 AA；多主题改变 60–85% 大面积画布/表面/墨色/材质关系，不只换按钮色；主题预览不线框假图。
- **参考变体**：`daylight-circadian-amber-stage`、`ysabella-dense-chroma-bento`、`freshfold-pricing-ledger`、`lxl-nightbreeze-seal-club`。
- **避坑/验收**：中途 accent drift / 到处彩虹标签/警告黄做中性提示；纯 #fff/#000 与脏灰底；多主题换皮同构。

### 13 · 表面层级与材质深度
- **思路**：通过画布/表面阶梯、发丝线、退让边框、克制阴影、磨砂/纸面/内高光建立真实空间，而不是“硬边框+大扩散灰影”。
- **具象关注点**：L0 画布 → L1 氛围/背景 → L2 边缘壳层/磨砂 → L3 正文纸面；卡片边框或阴影互斥；阴影 tinted + offset/blur；圆角阶梯严格递增（内≤外、≤3 档）；紧凑控件锁 8–10px 圆角防全局 round 变药丸；玻璃/磨砂仅功能性和克制使用；grain/vignette 只限固定 pointer-events-none 层且服从 reduced-motion；背景用纯色/层次化表面/真实纹理/主题材质/图像/几何光影建立深度，不靠随意渐变/发光/彩色阴影/装饰图形堆“艺术感”（Operate/Utility 不做装饰背景与环境动效）。
- **参考变体**：`cabino-baiya-dark-slate-glass-amenities`、`wrapped-cutting-mat-leather-hero`、`statehouse-shixia-wax-binder-hero`、`dermato-suyou-feathered-bottle-footer`。
- **避坑/验收**：边框和扩散影叠死；脏灰表面/低对比；装饰玻璃盖正文/整屏长滚动；材质与主题无关只是特效。

### 14 · 图像/媒体艺术指导与真实素材
- **思路**：图像是第一视觉资产，必须艺术指导（主体/裁切/比例/光线/材质/遮罩/色调统一），真实素材比假插画/假截图更可信。
- **具象关注点**：Material inventory（real / pictures / absent）；hero/gallery/product/space 必须真实图或真实可交互产品；统一比例/裁切/focal point/色调；真实产品截图不画假浏览器 chrome；产品/空间/人物用实拍，不拿库图冒充客户；图标同风格线宽；留空槽位诚实标注而非画假图。
- **参考变体**：`ui8-featured-mosaic-hero`、`provence-serif-editorial-hero`、`lxl-nightbreeze-split-hero`、`filip-yinjian-proof-sheet-matrix`。
- **避坑/验收**：div 假截图/假终端/假仪表盘；渐变球当 hero 视觉；图库风格杂乱/比例失衡；手绘假插画/emoji 当图标。

### 15 · 细节工艺与光学对齐
- **思路**：高级感落在毫米级细节：对齐、光学中心、数字、图标、内高光、边角、留白一致性。
- **具象关注点**：数学对齐后再做光学补偿（图标按钮/播放三角/圆形头像 1–2px）；表格/计数 tabular-nums；卡片 CTA 底对齐；价格表基线对齐；`text-wrap` 防孤字；图片防 CLS（宽高/比例）；focus ring 用 outline 不挤布局；hover/active 不移动布局；SVG 图标视觉居中；按钮/标签 320 起不换行。
- **参考变体**：`longeva-hengdu-editorial-hero-about`、`filip-yinjian-proof-sheet-matrix`、`goodgarms-typographic-cloud`、`statehouse-shixia-wax-binder-hero`。
- **避坑/验收**：图标偏心、按钮高度参差、数字不齐、英文/中文孤字、卡片按钮高低不齐、focus 挤动布局。

## D · 动效、交互与状态（16–20）

### 16 · 有目的的动效预算
- **思路**：动效只解释状态/空间/故事，不装饰；少而精的 authored moment 比全页同款 fade 高级。**先分清三类职责：反馈（必需）/ 连续性（必需，硬切即失败，不占 authored moment 预算）/ 编排（有预算）**，见 `motion-and-choreography.md`。
- **具象关注点**：频率门（高频/键盘即时，但不等于无 enter/exit 的硬切）；时长按语境（Product 180–300ms，polish 200–500ms，展示可服务效果）；缓动 ease-out/spring 不用 linear/power1.out；只动 transform/opacity（+颜色、disclosure 行高）；减少动态偏好下内容默认可见的等价静止构图；同页 ≤1 marquee/循环；不同组件不统一套 fadeInUp/blur-in/hover-scale/stagger/utility bounce；**路由/视图/浮层/列表/展开/主题必须有连续性与退场**。
- **参考变体**：`daylight-interrupted-manifesto`、`goodgarms-centered-opposing-hero`、`standalone-chapter-snap-deck`。
- **避坑/验收**：全页每段入场动效+每卡 hover 放大；pulse 状态点；5 个跑马灯；没有 reduced-motion；动效无因果/不可打断/过慢。

### 17 · 微交互与鼠标/焦点反馈
- **思路**：每个可交互元素要有明确、克制、符合预期的反馈；hover/active/focus-visible 各有语义，不是所有元素同一个 scale。状态变化（toggle/开关/加载→内容/校验/计数/进度）必须有过渡与 ≤100ms 第一反馈。
- **具象关注点**：链接下划线/箭头位移、图片交叉渐显/压暗聚光、卡片浮起/描边、光标跟随/磁吸/聚光灯、暂停/旋转/翻面、可点击提示；hover 过渡约 150–200ms；按压 scale(.98)/位移 1px；focus-visible ≥3:1 即时出现不淡入；hover 只限 `hover:hover`；给触摸/键盘同等反馈；浮层/菜单/对话框进出场与列表增删过渡见 `motion-and-choreography.md`。
- **参考变体**：`goodgarms-typographic-cloud`、`blogger-xunwu-missed-arrow-cards`、`crevo-jizhen-together-orb-footer`、`markfolio-yanzhi-floating-dock`、`kite-plotline-collab-cursors`。
- **避坑/验收**：无反馈/只有 hover 才能用；每个卡片同一 hover scale；动画延迟/卡顿；hover 导致布局跳动/文字换行；触屏粘滞 hover。

### 18 · 跟手直接操纵与物理反馈
- **思路**：拖拽/调宽/滑块/折叠/滑动等直接操纵要 1:1 跟手、有边界/阻尼/惯性/可中断/键盘可达，制造高级“手感”。
- **具象关注点**：拖拽中关闭 transition；热区大于视觉线（8–10px）；最小/最大边界 + 视口钳制；阻尼区/折叠阈值/持久化上次宽度；速度阈值（不是纯距离）；sliding pill/shared-element 指示；弹层 transform-origin 指向触发器；手势跟随/取消/回弹；aria 语义+键盘/方向键/双击复位。
- **参考变体**：`filip-qixu-sheet-strip-morph`、`moremud-mudline-drag-lookbook`、`filip-yinjian-filmstrip-inspector`、`visaro-suyi-draggable-dotted-globe`。
- **避坑/验收**：拖不动/掉帧/松手跳变；拖完丢失有效尺寸；只能鼠标操作；拖动时动画延迟；无边界/阻尼。

### 19 · 完整交互状态与渐进披露
- **思路**：控件/页面不是“成功理想态”，而是全状态系统；复杂信息按需逐步揭示，降低认知负荷。
- **具象关注点**：适用状态 default/hover/focus-visible/active/disabled/loading/error/success/empty/read-only；表单 label 上方、错误原因+修复、字段下、aria-invalid/describedby；loading 骨架匹配布局/保留按钮宽度；空状态给原因+下一步+CTA；成功可见时沉默或 aria-live；错误/空/权限状态都设计；条件渲染/tab/toggle 有连贯过渡；渐进披露分组/折叠/高级选项。
- **参考变体**：`notion-hero-live-workspace`、`ui8-typepress-bento-pass`、`heron-banchi-pattern-audit`、`freshfold-pricing-ledger`。
- **避坑/验收**：只有静态成功态；hover-only；错误只说 Invalid；placeholder 当 label；loading 转圈导致 CLS；空状态空白。

### 20 · 滚动叙事与章节节拍
- **思路**：长页面通过粘性/分镜/横移/分步/滚动揭示制造节奏和讲述，而不是一路同速滚到底；但必须保留用户控制与边缘放行。**内容默认可见，滚动只做增强**；scroll-spy/进度/锚点平滑滚动是基础连续性，见 `motion-and-choreography.md`。
- **具象关注点**：sticky stack / pinned scroll / horizontal scroll / scroll-snap / word scrub / 章节导轨 / 进度线 / 速度耦合；长章节内部可自由读、到边缘再切屏；移动端关闭强制吸附/横向滚动；键盘/触摸/减弱动态可静态或直接跳转；动效预算内只一个主滚动叙事；分区揭示用 `animation-timeline: view()`/IntersectionObserver，未支持时完整可见。
- **参考变体**：`standalone-chapter-snap-deck`、`longeva-clinical-step-compare`、`lxl-nightbreeze-spotlight-deck`、`hazel-chenmo-scroll-unblur-manifesto`。
- **避坑/验收**：无条件 preventDefault 锁死滚动；移动端强制 snap；多段同时 scroll-jacking；导轨遮挡正文；无降级/无法跳过。

## E · 信息架构、内容与转化（21–25）

### 21 · 任务动线与单一主 CTA
- **思路**：页面先回答用户“这是什么/为什么信/下一步做什么”；一个区域/时刻只有一个主动作，主路径无断点。
- **具象关注点**：3 秒看懂定位/主任务；标题/副文/主 CTA 首屏可见；主 CTA 唯一 + 次 CTA ≤1；同意图全页同措辞；区块顺序=用户问题链（价值→证据→机制→转化）；导航可预期；首屏不放信任 wall/价格/功能清单；首屏最多 4 文本元素（可选 eyebrow、标题 ≤2 行、副文 ≤20 词、CTA）。
- **参考变体**：`goodgarms-centered-opposing-hero`、`heron-banchi-titleblock-cta`、`notion-hero-live-workspace`、`freshfold-pricing-ledger`。
- **避坑/验收**：多个同等权重 CTA；首屏标题 3–4 行/CTA 折叠下；先讲功能后讲价值；导航/CTA 命名不一致。

### 22 · 导航、目录与多轴筛选发现
- **思路**：让用户知道自己在哪、能去哪、如何缩小范围；筛选/目录/搜索/切换即时有反馈、可清除、有结果数/空状态。
- **具象关注点**：nav IA（顶级 ≤5/分组 ≤8、深度 ≤3、当前态明显、移动底部 ≤5）；搜索/筛选/分类 chips/词云/多轴组合/切换 tab/视图切换/面包屑；结果数、一键清除、空/错/加载；筛选与 URL/历史或状态同步（适用时）；文本与控件层级不喧宾夺主。
- **参考变体**：`goodgarms-typographic-cloud`、`ui8-dark-asset-filter-grid`、`northeasttomato-sku-catalog-grid`、`ysabella-marquee-filter-ribbon`。
- **避坑/验收**：找不到当前位置/返回；筛选无反馈/无清除/空态空白；选项墙（>4 同级）；图标无标签。

### 23 · 陈列、画廊与策展节奏
- **思路**：作品/商品/案例/内容陈列不是把卡片排满，而是“策展”：主次、节奏、观看距离、聚焦与呼吸。
- **具象关注点**：陈列语法选型（editorial grid / asymmetric mosaic / Bento / masonry / 轨道画廊 / 拖拽滑道 / 印样墙 / 拍立得 / 对比台 / 折角纸卡）；主推 vs 次要；比例/裁切一致；hover/选中聚焦（压暗其他/浮起/放大/交叉渐变/切换预览）；详情查看器；内容量适配（少条目收敛列数）。
- **参考变体**：`ysabella-dense-chroma-bento`、`filip-qixu-sheet-strip-morph`、`filip-yinjian-proof-sheet-matrix`、`ui8-featured-mosaic-hero`、`cabino-qingmo-clothesline-polaroids`。
- **避坑/验收**：3 列等大卡片没主次；空列/空 Bento 格；所有图同比例；hover 只做无意义 scale；陈列抢过主 CTA。

### 24 · 价值证明、对比与定价转化
- **思路**：把“为什么选你/值不值/买哪个”变成可比较、可信、可行动的体验，而不是自夸文案堆砌。
- **具象关注点**：价值矩阵（3 列无边框/图标落点/聚光灯）、对比（步骤对照/前后拖拽/可交互校核/账本/ROI）、定价（档位数量真实、年付切换、推荐档、功能对齐、透明明细、发票/票据/订阅化表达）、真实证据（案例/数据/引述/资质/Logo，不编造）、风险低提示/FAQ/保证。
- **参考变体**：`goodgarms-borderless-value-matrix`、`freshfold-pricing-ledger`、`draftr-mozhu-dark-power-pricing`、`heron-banchi-pattern-audit`、`daylight-glare-wipe-comparator`。
- **避坑/验收**：三张等大卖点卡无证明；假数据/假 Logo/假评价；定价功能行不对齐；只有自称没有对比/证据。

### 25 · 叙事、证言与收束页脚
- **思路**：页面结尾要收束情绪与信任，留下记忆点与下一步，而不是通用链接列+邮件订阅。
- **具象关注点**：品牌宣言/manifesto（留白+一个交互/洞见）、证言（真实姓名/角色/公司、≤3 行、具体场景/票据/活页/对话气泡）、时间线/里程碑、FAQ/信任徽章、收束 CTA（二维码/下载/预约/订阅）、签名式页脚（替字圆章/羽化融底/裱框 colophon/波浪花边）；全页收束不堆多个竞争行动。
- **参考变体**：`daylight-interrupted-manifesto`、`statehouse-shixia-spiral-notebook-quotes`、`crevo-jizhen-chat-bubbles-quotes`、`crevo-jizhen-together-orb-footer`、`habitline-yuxi-cloud-earth-qr-finale`。
- **避坑/验收**：页脚只是普通链接列；证言像模板/过长/全 5 星；宣言又长又密；结尾再塞强弹窗/多 CTA。

## F · 文案、适配、系统与品质（26–30）

### 26 · 文案即设计（Copy-first）
- **思路**：文案与微文案是界面材质的一半；具体、真实、一致的语言比空泛“高级感”更能去 AI 味。
- **具象关注点**：文案先于版式；事实表/真实内容；H1 点名品类/对象/具体事物；首屏一个真实硬事实；CTA=动词+对象且全页同一措辞；错误=原因+修复；空状态=行动邀请；平实主动语态；去空话营销词/virtue words/格言式 not-X-but-Y 超量/em-dash 装饰/假人名假数据。
- **参考变体**：`daylight-interrupted-manifesto`（宣言文案）、`ui8-bento-pass-banner`（定价文案结构）、`notion-hero-live-workspace`（产品文案/操作标签）、`goodgarms-centered-opposing-hero`（短句主标）。
- **避坑/验收**：placeholder/lorem/假数据；5 个同义 CTA 词；标题空洞；错误含糊；中文孤字/过长段落。

### 27 · 响应式重排与移动 Floor
- **思路**：移动端不是桌面缩小，而是信息优先级重排；多列/动效/交互都要有明确降级。
- **具象关注点**：320/375/390/768 测试；每多列 section 声明 collapse；移动端 1–2 列、隐藏辅助、保留主信息/主行动；hero CTA 首屏可见；触控 ≥44px；safe-area/`viewport-fit=cover`；无 hover 依赖；无横向溢出；M1–M6（overflow-x clip、minmax(0,1fr)、长标题 anywhere、单 top:0 sticky、全大写行高 ≥1、按钮不换行）；min-h-dvh；移动端关闭强制吸附/重动效。
- **参考变体**：`cabino-pine-linen-hero`、`goodgarms-centered-opposing-hero`、`standalone-chapter-snap-deck`、`ysabella-sticker-collage-hero`。
- **避坑/验收**：桌面布局硬压；按钮折行/缺触控；横向滚动/遮挡正文；hover-only；移动强制 snap。

### 28 · 可访问性与包容
- **思路**：可访问性是质量底线不是附加项；视觉/交互/语义都要让不同能力与设备可用。
- **具象关注点**：对比 body/placeholder ≥4.5:1，大文本/边界/focus ≥3:1；语义 HTML/标题顺序/landmark/label/alt；键盘可达/Tab 顺序/focus-visible/不裁切/弹窗/菜单 Esc 并还焦点；ARIA 状态正确且遵循 APG；reduced-motion/静止构图；非颜色线索（图标/文字/图案）；zoom 200%/字号缩放/触摸 44px/读屏状态播报（live region）。
- **参考变体**：`standalone-chapter-snap-deck`、`notion-hero-live-workspace`、`heron-banchi-pattern-audit`、`ui8-typepress-bento-pass`。
- **避坑/验收**：无 focus/outline none；只用颜色表意；div 当按钮；icon-only 无 label；100vh 截断/横向溢出；reduced-motion 下内容 opacity:0 不可见。

### 29 · 设计系统·Token 健康·多主题与设计上下文
- **思路**：统一语义源让多页面/多主题/多状态保持一致且可维护；但系统本身也要健康，不能盲目复用脏 token。
- **具象关注点**：三层 token（primitive→semantic→component）；颜色/字体/间距/圆角/阴影/动效全走 token，组件不裸 hex；边框与阴影互斥；圆角阶梯严格递增/内≤外；紧凑圆角守卫；语义色诚实；多主题宏观画布/表面/墨色/材质变化（非只换按钮色）；设计上下文（`DESIGN.md`/`PRODUCT.md`/tokens）跨会话继承；共享组件原语和同源模式清扫；旧项目保留有效品牌资产。
- **参考变体**：`kite-plotline-cmf-token-switcher`、`markfolio-yanzhi-asymmetric-mosaic`、`daylight-circadian-amber-stage`、`lxl-nightbreeze-split-hero`。
- **避坑/验收**：脏 token 复制到全页；同类组件各写一套；多主题换皮同构；暗/亮模式只反色；跨页面样式漂移；硬编码值四散。

### 30 · 品质门禁与真实渲染验证
- **思路**：设计质量要通过真实渲染、真实交互和反套路检查证明；lint/build/清单全过≠高级。
- **具象关注点**：Gate 0 Promise kept（方向/Design Read 承诺项逐条核对）；Gate 1 真实渲染（文件/图片/字体加载、无 console error）；Gate 2 多宽度 320/375/390/768/1440（无溢出/遮挡/CTA 可见/keyboard/focus/reduced-motion）；Gate 3 反廉价 30 秒自检（反默认、单 accent、eyebrow/布局家族、真素材/真数据、动效、文案、对比、图表）；Gate 4 fresh-context review；Clean ≠ Premium 检查：若仍平庸升级 L2/L3，而不是继续 L1；截图/证据/未验证项诚实汇报。
- **参考变体**：综合全部 187 卡与 `modern-craft-floor.md`；无单独某张卡能代表“验证”，它是贯穿全流程的门禁。
- **避坑/验收**：未实际渲染就声称已验证；把自检清单通过当质量证明；只看桌面不看 390；只修缺陷不做正向构图；导出/交付无证据/无未验证说明。

### 31 · 规范、规则与参数清单的可核对装置（反平铺）
- **思路**：规范、规则、参数、条款、检查项这类“定义型内容”最常见的失败是默认写成两列 `dl` 或三线表格平铺——语义正确、无障碍也过得去，但视觉与体验为零。它们天然有三类任务：**定位**（属于哪一层 / 哪一步）、**对照**（同一维度在不同对象上的取值）、**核对**（是否通过 / 由什么守住），应该按所在 Surface 做成可定位、可对照、可核对的装置，而不是“左标题 + 右解释”的说明书。**是否该做成装置按 Surface 判断**：Persuade / Experience 必须做；Operate 做成可扫描、可定位、带状态的编号表或行内检查；Read 文档、法务条款、设置项说明允许平铺，但要在 Region Inventory 显式标 `plain-by-intent`。通用路由与无卡兜底见 [`content-type-routing.md`](content-type-routing.md)。
- **具象关注点**：先给结构（分层叠栈 / 编号步骤 / 层级树），再让条目挂到结构上——点层或步骤时条目、取值、状态同步切换，点条目时结构里对应位置高亮；默认展开第一项，不留空白等待；每项除了说明句，带一个**可验证的值或状态**（取值、所属文件、通过 / 失败、守护脚本），而不是只有形容词；至少一个可操作动作（切层、运行校验、采纳 / 展开）；同屏只留一个主装置，旁边用发丝线与编号列表做注脚；移动端把叠层收成可点选分段或手风琴，不强行并排。
- **参考变体**：`teepin-portapu-stack-promises`、`heron-banchi-pattern-audit`、`longeva-clinical-step-compare`、`crevo-qiongtong-cobalt-wireframe-ledger`、`goodgarms-borderless-value-matrix`、`heron-gongdu-budget-ledger`。
- **避坑/验收**：Persuade / Experience 区域用两列 `dl` / 表格平铺且未声明 `plain-by-intent`；只有解释没有取值与状态；右栏初始空白；所有条目等权等大、没有主结构；两栏各放一个互不联动的列表；交互只有 hover 变色、没有内容联动；移动端仍强行三列；在 Read / 设置里为了“装置感”强加拖拽或动画。

---

## 快速组合参考（只选 relevant，不要全做）

| Surface / 目标 | 优先核心点（示例，可增删） |
|---|---|
| **品牌/营销 Landing（Persuade）** | 01 焦點、02 方向、04 非对称、05 签名、06–08 呼吸与区域衔接、11–14 字体/色彩/材质/图像、16–17 动效与 hover、21 动线、23–25 转化/证明/收束、26 文案、30 门禁 |
| **Workspace / SaaS App（Operate）** | 01 焦点、06–10 空间/分组/布局、11–13 字体/色彩/表面、15 细节、16 动效克制、17–19 hover/直接操纵/状态、21–22 动线/筛选、27–30 移动/无障碍/系统/门禁 |
| **作品集 / 画廊（Experience）** | 01 焦点、03–05 比例/构图/签名、06–08 呼吸/边距/衔接、11–14 字体/色彩/材质/图像、17 hover、20 滚动叙事、23 陈列、25 收束、27 移动、30 门禁 |
| **文档/编辑阅读（Read）** | 01 焦点、03 比例、06–08 呼吸/间距/衔接、11–13 字体/色彩/表面、19 状态、21 动线、26 文案、27–28 移动/无障碍、29 系统、31 规范装置、30 门禁 |
| **规范 / 规则 / 参数 / 清单区域** | 31 可核对装置（反平铺）、09 分组克制、10 布局家族、12 色彩角色、15 细节对齐、17 微交互、27 移动、28 无障碍 |
| **旧项目“干净但平庸”升级** | 02 方向、05 签名、04 非对称/构图、06–08 空间节奏/衔接、10 布局家族、11 字体、12 色彩、14 图像、17 hover、21/23/24/25 主区重构、30 门禁（升级 L2/L3，不停留 L1） |
