# 主题与表面令牌

主题不是色板堆砌，是从产品场景推导出来的。规范契约见 [design-system.md](./design-system.md)。
本骨架把语义令牌拆成两个**表面层**：Portal 门户（编辑式、说服）与 Admin 管理端（工作台、操作），各自拥有独立词表、取值、标题字体、圆角、阴影与动效预算；只共享 [foundation.css](../../src/styles/foundation.css) 的字体栈、缓动、时长与共享原语契约。落地新项目时：保留方法，替换实例。

## 1 · 推导方法（与项目无关）

一套主题 =「中性色温 + 主色色相 + 状态色」三个决定；每个表面各自推导一遍，不互相抄值：

1. **先定表面与场景**：Portal 是编辑式说服页（纸面、品牌、阅读节奏），Admin 是高频工作台（中性台阶、紧凑、信息密度）
2. **定中性色温**：工作台用冷灰（清晰、理性）；门户用纸面色（低刺激、有编辑感）。所有中性色 OKLCH 色度 C ≤ 0.03
3. **定主色 / 品牌色**：主色只点睛（主操作、聚焦、选中）；Portal 另有 `highlight` 做编辑式强调，Admin 另有 `info / warning / success / danger` 与图表色
4. **派生状态色**：状态色与主色色相差 ≥ 20°，冲突时改状态色不改主色
5. **定表面专属尺度**：标题字体（Portal 编辑体 / Admin 无衬线）、圆角档位、阴影、软底混合比例、动效预算
6. **出浅色 + 暗色两组**：暗色不是第二套主题，是同一气质的亮度翻转；主色色相偏差 ≤ 10°
7. **逐项验收**：两个表面 × 3 套主题 × 浅 / 暗分别过对比度矩阵（design-system.md §10），过了才写代码

## 2 · 表面分工

| 表面 | 作用域 | 令牌文件 | 颜色词表 | 标题字体 | 圆角 sm / md / lg / xl | 阴影 / 软底 | 动效 | 典型页面 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Portal | `[data-surface='portal']` | `portal.css` | `paper` `card` `inset` `wash` `inverse` · `ink` `ink-soft` `on-brand` `on-inverse` `on-inverse-soft` · `rule` `rule-strong` `inverse-rule` `focus` · `brand` `brand-hover` `brand-ink` `highlight` · 状态 + 软底 | Fraunces（`font-editorial`；契约 `font-display` 同源） | 6 / 10 / 16 / 24px | 纸面柔影；`soft-mix` 14% / 20% | 120 / 180 / 320ms + 560ms 揭示（`animate-reveal`） | `/` 门户 |
| Admin | `:root`（默认表面）与 `[data-surface='admin']` | `admin.css` | `canvas` `surface` `raised` `field` `well` `subtle` `selected` `sidebar` · `ink` `ink-muted` `on-accent` `on-danger` · `line` `line-strong` `focus` · `accent` `accent-hover` `accent-text` · 状态 + 软底 · `chart-1…5` · `scrim` | Space Grotesk（`font-display`） | 4 / 6 / 8 / 10px | 功能阴影；`soft-mix` 12% / 18% | 120 / 180 / 320ms | `/admin` 管理端 |

**共享原语契约**：`components/ui` 与 `components/common` 只消费契约角色（`--canvas` `--surface` `--ink` `--accent` `--line` `--focus` `--soft-mix` `--elevation-*` `--surface-display-font` `--surface-radius-*` 等）。`admin.css` 在 `:root` 把契约绑定到 Admin 令牌；`portal.css` 在 `[data-surface='portal']` 改绑到 Portal 令牌。同一个 `Button` 在两边保留同一套键盘与焦点行为，品牌色、圆角、标题字体、阴影随表面切换。

## 3 · 主题实例（同一 id，两套解读）

| 主题 ID | 名称 | 气质 | Portal 解读 | Admin 解读 |
| --- | --- | --- | --- | --- |
| `studio-slate`（默认） | 晨曦石板 | 冷灰，群青蓝 | 冷纸 + 墨字 + 钴蓝品牌 + 赭石高亮 | 冷灰工作台 + 群青蓝主色 |
| `warm-editorial` | 暖绒典藏 | 燕麦纸，琥珀 | 燕麦纸 + 赤陶品牌 + 苔绿高亮 | 暖灰工作台 + 琥珀主色 |
| `nordic-emerald` | 北欧松墨 | 雾灰，冷杉绿 | 雾纸 + 松绿品牌 + 赭黄高亮 | 雾灰工作台 + 冷杉绿主色 |

## 4 · Portal 浅色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `portal-paper` | `#F5F3EE` | `#F6EFE2` | `#F1F4F0` |
| `portal-card` | `#FFFDF8` | `#FFFBF3` | `#FBFDFA` |
| `portal-inset` | `#ECE8DF` | `#EFE5D3` | `#E6ECE7` |
| `portal-wash` | `#E3DDD0` | `#E8DBC5` | `#DAE3DC` |
| `portal-inverse` | `#161A22` | `#2A1F17` | `#14231B` |
| `portal-ink` | `#1B1F27` | `#2A2119` | `#17231D` |
| `portal-ink-soft` | `#545A66` | `#66584A` | `#55645C` |
| `portal-on-brand` | `#FFFFFF` | `#FFF9F0` | `#F6FBF7` |
| `portal-on-inverse` | `#F7F4EC` | `#F8F0E3` | `#EEF5EF` |
| `portal-on-inverse-soft` | `#C4C1B8` | `#C9BCA9` | `#B8C7BD` |
| `portal-rule` | `#DDD7CA` | `#DFD2BD` | `#D3DDD5` |
| `portal-rule-strong` | `#7C7F87` | `#857560` | `#7A8980` |
| `portal-inverse-rule` | `#343A47` | `#4A3B2E` | `#2E4437` |
| `portal-focus` | `#1D4ED8` | `#9A3412` | `#14532D` |
| `portal-brand` | `#1E4FD7` | `#9A3412` | `#14532D` |
| `portal-brand-hover` | `#173FAE` | `#7C2A0E` | `#0E3F22` |
| `portal-brand-ink` | `#1B46BE` | `#8E2F10` | `#12512B` |
| `portal-highlight` | `#983A18` | `#3F6212` | `#855006` |
| `portal-success` | `#186033` | `#365F18` | `#385F1A` |
| `portal-warning` | `#7E4408` | `#7C4B05` | `#7E4C06` |
| `portal-danger` | `#A61E18` | `#A61E18` | `#A61E18` |
| `portal-danger-hover` | `#8C1914` | `#8C1914` | `#8C1914` |
| `portal-info` | `#175579` | `#175579` | `#0E5270` |
| `portal-on-danger` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |

## 5 · Portal 暗色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `portal-paper` | `#101216` | `#15110C` | `#0C120F` |
| `portal-card` | `#171A21` | `#1E1812` | `#131B16` |
| `portal-inset` | `#1D212A` | `#261E16` | `#1A241E` |
| `portal-wash` | `#262B36` | `#32281D` | `#24322A` |
| `portal-inverse` | `#ECE7DB` | `#EFE4D2` | `#E6EEE8` |
| `portal-ink` | `#E7E4DC` | `#ECE2D2` | `#DDE7E0` |
| `portal-ink-soft` | `#A9A79F` | `#B3A795` | `#A0B0A6` |
| `portal-on-brand` | `#0A1020` | `#1B0F08` | `#06130C` |
| `portal-on-inverse` | `#1A1D24` | `#1E1711` | `#12201A` |
| `portal-on-inverse-soft` | `#4A4E57` | `#5A4C3E` | `#4E6257` |
| `portal-rule` | `#2A2F3A` | `#33291F` | `#24322A` |
| `portal-rule-strong` | `#737A88` | `#857663` | `#6F8277` |
| `portal-inverse-rule` | `#D2CCBE` | `#D5C6B0` | `#C3D2C8` |
| `portal-focus` | `#8FB0FF` | `#F0A36B` | `#7FD6A4` |
| `portal-brand` | `#6E9BFF` | `#F0A36B` | `#7FD6A4` |
| `portal-brand-hover` | `#8FB0FF` | `#F6B98A` | `#9BE3B8` |
| `portal-brand-ink` | `#9DBBFF` | `#F4B184` | `#8ADFB0` |
| `portal-highlight` | `#F0A070` | `#B5D97A` | `#F2C464` |
| `portal-success` | `#6FD08C` | `#8FD17A` | `#9BDB7E` |
| `portal-warning` | `#F0B45A` | `#F2C14E` | `#F0C75E` |
| `portal-danger` | `#FF8A80` | `#FF9389` | `#FF9389` |
| `portal-danger-hover` | `#FFA8A0` | `#FFB0A8` | `#FFB0A8` |
| `portal-info` | `#7CC7E8` | `#7FCBE0` | `#7CC7E0` |
| `portal-on-danger` | `#1A0B0A` | `#1E0D0B` | `#1E0D0B` |

## 6 · Admin 浅色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `admin-canvas` | `#F8FAFC` | `#FAF8F5` | `#F5F7F6` |
| `admin-surface` | `#FFFFFF` | `#FFFDFA` | `#FFFFFF` |
| `admin-raised` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `admin-field` | `#FFFFFF` | `#FFFDFA` | `#FFFFFF` |
| `admin-well` | `#F1F5F9` | `#F5F1EA` | `#F0F3F1` |
| `admin-subtle` | `#F1F5F9` | `#F3EFE8` | `#EFF2F0` |
| `admin-selected` | `#E2E8F0` | `#E9E3D8` | `#E3E8E5` |
| `admin-sidebar` | `#F1F5F9` | `#F3EFE8` | `#EFF2F0` |
| `admin-ink` | `#334155` | `#44403C` | `#34433C` |
| `admin-ink-muted` | `#58677E` | `#68625E` | `#5A6962` |
| `admin-line` | `#E2E8F0` | `#E7E0D4` | `#E1E7E3` |
| `admin-line-strong` | `#818C9C` | `#8E887F` | `#818D86` |
| `admin-focus` | `#2563EB` | `#B45309` | `#047857` |
| `admin-accent` | `#2563EB` | `#B45309` | `#047857` |
| `admin-accent-hover` | `#1D4ED8` | `#92400E` | `#065F46` |
| `admin-accent-text` | `#225AD6` | `#9D4808` | `#046F50` |
| `admin-on-accent` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `admin-success` | `#137236` | `#126F35` | `#446D0D` |
| `admin-warning` | `#A14A08` | `#8A5406` | `#9E4908` |
| `admin-danger` | `#BE2121` | `#B91C1C` | `#BB2020` |
| `admin-danger-hover` | `#B91C1C` | `#991B1B` | `#B91C1C` |
| `admin-on-danger` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `admin-info` | `#0D6C87` | `#0D6982` | `#03669D` |
| `admin-chart-1` | `#2563EB` | `#B45309` | `#047857` |
| `admin-chart-2` | `#0891B2` | `#0E7490` | `#0369A1` |
| `admin-chart-3` | `#059669` | `#4D7C0F` | `#B45309` |
| `admin-chart-4` | `#D97706` | `#7C3AED` | `#7C3AED` |
| `admin-chart-5` | `#7C3AED` | `#64748B` | `#DC2626` |

## 7 · Admin 暗色值

| 令牌 | studio-slate | warm-editorial | nordic-emerald |
| --- | --- | --- | --- |
| `admin-canvas` | `#0B0D12` | `#14110E` | `#0C110F` |
| `admin-surface` | `#151922` | `#1E1A15` | `#141B18` |
| `admin-raised` | `#1E2430` | `#2A241C` | `#1F2925` |
| `admin-field` | `#1B202B` | `#25201A` | `#1A221F` |
| `admin-well` | `#0F1218` | `#18140F` | `#0F1513` |
| `admin-subtle` | `#1E2430` | `#2A241C` | `#1F2925` |
| `admin-selected` | `#262C38` | `#332C22` | `#26322D` |
| `admin-sidebar` | `#0F1218` | `#18140F` | `#0F1513` |
| `admin-ink` | `#CBD5E1` | `#D6CEC0` | `#C9D3CE` |
| `admin-ink-muted` | `#94A3B8` | `#A8A29E` | `#8E9C95` |
| `admin-line` | `#262C38` | `#2E2820` | `#24302B` |
| `admin-line-strong` | `#666F80` | `#786F62` | `#68746F` |
| `admin-focus` | `#60A5FA` | `#F59E0B` | `#34D399` |
| `admin-accent` | `#2563EB` | `#D97706` | `#10B981` |
| `admin-accent-hover` | `#1D4ED8` | `#F59E0B` | `#34D399` |
| `admin-accent-text` | `#68AAFA` | `#F59E0B` | `#34D399` |
| `admin-on-accent` | `#FFFFFF` | `#14110E` | `#0C110F` |
| `admin-success` | `#4ADE80` | `#4ADE80` | `#A3E635` |
| `admin-warning` | `#FBBF24` | `#FDE047` | `#FBBF24` |
| `admin-danger` | `#F97F7F` | `#F98484` | `#F98787` |
| `admin-danger-hover` | `#FCA5A5` | `#FCA5A5` | `#FCA5A5` |
| `admin-on-danger` | `#0B0D12` | `#14110E` | `#0C110F` |
| `admin-info` | `#22D3EE` | `#22D3EE` | `#38BDF8` |
| `admin-chart-1` | `#60A5FA` | `#F59E0B` | `#34D399` |
| `admin-chart-2` | `#22D3EE` | `#22D3EE` | `#38BDF8` |
| `admin-chart-3` | `#34D399` | `#A3E635` | `#FBBF24` |
| `admin-chart-4` | `#FBBF24` | `#A78BFA` | `#A78BFA` |
| `admin-chart-5` | `#A78BFA` | `#94A3B8` | `#F87171` |

## 8 · 结构令牌

| 表面 | 明暗 | 主题 | scrim | soft-mix | elevation-card | elevation-float | elevation-top |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | studio-slate | `rgb(20 18 14 / 0.45)` | `14%` | `0 1px 2px rgb(28 25 20 / 0.05), 0 12px 32px -16px rgb(28 25 20 / 0.12)` | `0 24px 64px -24px rgb(28 25 20 / 0.28), 0 4px 12px rgb(28 25 20 / 0.08)` | `none` |
| portal | 浅色 | warm-editorial | `rgb(42 31 23 / 0.45)` | `14%` | `0 1px 2px rgb(42 31 23 / 0.05), 0 12px 32px -16px rgb(42 31 23 / 0.12)` | `0 24px 64px -24px rgb(42 31 23 / 0.28), 0 4px 12px rgb(42 31 23 / 0.08)` | `none` |
| portal | 浅色 | nordic-emerald | `rgb(20 35 27 / 0.45)` | `14%` | `0 1px 2px rgb(20 35 27 / 0.05), 0 12px 32px -16px rgb(20 35 27 / 0.12)` | `0 24px 64px -24px rgb(20 35 27 / 0.28), 0 4px 12px rgb(20 35 27 / 0.08)` | `none` |
| portal | 暗色 | studio-slate | `rgb(0 0 0 / 0.65)` | `20%` | `0 1px 0 rgb(255 255 255 / 0.04), 0 16px 40px -24px rgb(0 0 0 / 0.6)` | `0 24px 64px -16px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| portal | 暗色 | warm-editorial | `rgb(0 0 0 / 0.65)` | `20%` | `0 1px 0 rgb(255 255 255 / 0.04), 0 16px 40px -24px rgb(0 0 0 / 0.6)` | `0 24px 64px -16px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| portal | 暗色 | nordic-emerald | `rgb(0 0 0 / 0.65)` | `20%` | `0 1px 0 rgb(255 255 255 / 0.04), 0 16px 40px -24px rgb(0 0 0 / 0.6)` | `0 24px 64px -16px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08)` | `inset 0 1px 0 rgb(255 255 255 / 0.05)` |
| admin | 浅色 | studio-slate | `rgb(15 23 42 / 0.4)` | `12%` | `0 1px 2px rgb(15 23 42 / 0.04)` | `0 12px 32px -8px rgb(15 23 42 / 0.16), 0 2px 6px rgb(15 23 42 / 0.06)` | `none` |
| admin | 浅色 | warm-editorial | `rgb(15 23 42 / 0.4)` | `12%` | `0 1px 2px rgb(15 23 42 / 0.04)` | `0 12px 32px -8px rgb(15 23 42 / 0.16), 0 2px 6px rgb(15 23 42 / 0.06)` | `none` |
| admin | 浅色 | nordic-emerald | `rgb(15 23 42 / 0.4)` | `12%` | `0 1px 2px rgb(15 23 42 / 0.04)` | `0 12px 32px -8px rgb(15 23 42 / 0.16), 0 2px 6px rgb(15 23 42 / 0.06)` | `none` |
| admin | 暗色 | studio-slate | `rgb(0 0 0 / 0.6)` | `18%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.6), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |
| admin | 暗色 | warm-editorial | `rgb(0 0 0 / 0.6)` | `18%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.6), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |
| admin | 暗色 | nordic-emerald | `rgb(0 0 0 / 0.6)` | `18%` | `none` | `0 16px 40px -8px rgb(0 0 0 / 0.6), 0 0 0 1px rgb(255 255 255 / 0.06)` | `inset 0 1px 0 rgb(255 255 255 / 0.04)` |

## 9 · 切换器预览色板

`ThemeSwitcher` 必须传入 `surface`（`portal` / `admin`）：缩略图按当前**表面 × 实际明暗**取该表面自己的令牌值（`useTheme().resolvedMode`，`system` 跟随系统偏好），写在 `src/constants/theme.ts` 的 `THEMES[].preview[surface][mode]`，改令牌时必须同步：

| 预览字段 | Portal 取值 | Admin 取值 |
| --- | --- | --- |
| `canvas` | `--portal-paper` | `--admin-canvas` |
| `surface` | `--portal-card` | `--admin-surface` |
| `inset` | `--portal-inset` | `--admin-well` |
| `accent` | `--portal-brand-ink` | `--admin-accent-text` |
| `line` | `--portal-rule` | `--admin-line` |

| 表面 | 明暗 | 主题 | canvas | surface | inset | accent | line |
| --- | --- | --- | --- | --- | --- | --- | --- |
| portal | 浅色 | studio-slate | `#F5F3EE` | `#FFFDF8` | `#ECE8DF` | `#1B46BE` | `#DDD7CA` |
| portal | 浅色 | warm-editorial | `#F6EFE2` | `#FFFBF3` | `#EFE5D3` | `#8E2F10` | `#DFD2BD` |
| portal | 浅色 | nordic-emerald | `#F1F4F0` | `#FBFDFA` | `#E6ECE7` | `#12512B` | `#D3DDD5` |
| portal | 暗色 | studio-slate | `#101216` | `#171A21` | `#1D212A` | `#9DBBFF` | `#2A2F3A` |
| portal | 暗色 | warm-editorial | `#15110C` | `#1E1812` | `#261E16` | `#F4B184` | `#33291F` |
| portal | 暗色 | nordic-emerald | `#0C120F` | `#131B16` | `#1A241E` | `#8ADFB0` | `#24322A` |
| admin | 浅色 | studio-slate | `#F8FAFC` | `#FFFFFF` | `#F1F5F9` | `#225AD6` | `#E2E8F0` |
| admin | 浅色 | warm-editorial | `#FAF8F5` | `#FFFDFA` | `#F5F1EA` | `#9D4808` | `#E7E0D4` |
| admin | 浅色 | nordic-emerald | `#F5F7F6` | `#FFFFFF` | `#F0F3F1` | `#046F50` | `#E1E7E3` |
| admin | 暗色 | studio-slate | `#0B0D12` | `#151922` | `#0F1218` | `#68AAFA` | `#262C38` |
| admin | 暗色 | warm-editorial | `#14110E` | `#1E1A15` | `#18140F` | `#F59E0B` | `#2E2820` |
| admin | 暗色 | nordic-emerald | `#0C110F` | `#141B18` | `#0F1513` | `#34D399` | `#24302B` |

`preview` 只服务主题选择器的示意缩略图，不注册为 Tailwind 令牌；组件内联色值仅限此处，并注释来源。Portal 与 Admin 的同一主题 id 预览色板必须不同（由 `check:themes` 逐项核对）。

## 10 · 派生规则与核对

**Portal（编辑式）**

- 文字两级 `ink` / `ink-soft`，品牌文字 `brand-ink`，编辑强调 `highlight`；全部在 `paper` `card` `inset` `wash` 上 ≥ 4.5:1
- 软底徽标只允许叠在 `paper` / `card` 上（`wash` 上会跌破 4.5:1，改用纯文字或 `portal-inset` 中性底）
- `on-brand` 在 `brand` / `brand-hover` 上 ≥ 4.5:1；`on-danger` 在 `danger` / `danger-hover` 上 ≥ 4.5:1
- `on-inverse` / `on-inverse-soft` 在 `inverse` 上 ≥ 4.5:1；暗色下 `inverse` 翻成浅纸色、文字取深墨，形成反白带
- `rule-strong` 作为控件 / 描边边界在 `paper` `card` `inset` 上 ≥ 3:1；`focus` 在 `paper` `card` 上 ≥ 3:1

**Admin（工作台）**

- `ink` / `ink-muted` 与 `accent-text` / 状态色纯文字在 8 个表面（含 `selected` / `sidebar`）上 ≥ 4.5:1
- `*-soft` 徽标只允许叠在 `surface` `canvas` `raised` `field` `well` `subtle`，禁止 `selected` / `sidebar`
- `line-strong` 在 `canvas` `surface` `raised` `field` `well` 上 ≥ 3:1；`focus` 在 `canvas` / `surface` 上 ≥ 3:1
- 暗色主色策略：slate 暗色按钮保留 `#2563EB` + 白字；warm / nordic 暗色按钮用亮色 + 深字 `on-accent`

**分叉护栏**：`npm run check:ui` 除对比度外还校验：两个表面的契约绑定完整、词表不混用（Portal 不得出现 `sidebar` / `chart-*`，Admin 不得出现 `brand` / `highlight`）、每个主题 × 明暗下 `admin-accent` ≠ `portal-brand`、`admin-canvas` ≠ `portal-paper`、`admin-accent-text` ≠ `portal-brand-ink`、软底比例不同、`rounded-md` 与 `font-display` 解析为不同值。当前共 912 组对比度全部通过（以 `npm run check:ui` 输出为准）；实时预览可在 Portal 首页「主题」区或 Admin 侧栏「外观」入口切换。

## 11 · 修改或新增主题

1. 按 §1 的方法分别为 Portal 与 Admin 推导，填两组浅色 / 暗色值；不要互相复制
2. `src/styles/admin.css` 加 `html[data-theme='名字']` 与 `html.dark[data-theme='名字']`（完整 28 个颜色令牌 + 5 个结构令牌），核对 §10 Admin 约束
3. `src/styles/portal.css` 加 `html[data-theme='名字'] [data-surface='portal']` 与 `html.dark[data-theme='名字'] [data-surface='portal']`（完整 24 个颜色令牌 + 5 个结构令牌），核对 §10 Portal 约束
4. 同步本文 §4–§9 的色值表与预览色板
5. `src/constants/theme.ts` 的 `THEMES` 加一条（`label` / `hint` / `preview.portal` / `preview.admin`），`types/theme.ts` 的 `ThemeId` 加联合成员
6. `index.html` 防闪烁脚本的 `validThemes` 加新 id
7. 运行 `npm run check:themes` 与 `npm run check:ui`（`npm run build` 已前置）确认同步、分叉与对比度全部达标
8. 走完 design-system.md §10 的六种组合 × 两个表面验收
