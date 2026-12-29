#!/usr/bin/env node
/**
 * 设计系统护栏（零依赖，build 前置执行）：
 * 1) 对比度：分别扫描 admin.css 与 portal.css，校验两个表面 × 3 套主题 × 浅/暗的允许配对。
 * 2) 表面隔离：两个表面的契约绑定完整、词表不混用、取值确实分叉（品牌色 / 纸面 / 圆角 / 标题字体 / 软底比例）。
 * 3) 源码守卫：禁止裸色值、局部 --token、按主题 id 分支、!important 越界、未登记任意值、重复原语，
 *    以及跨表面误用令牌（Portal 文件不得出现 admin- 令牌或契约颜色类，Admin 文件不得出现 portal- 令牌，共享原语不得写表面专属令牌）。
 *
 * 例外登记在下方白名单中，并与 docs/reference/design-system.md「样式护栏与例外」保持一致。
 */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const errors = []
const fail = (message) => errors.push(message)

/* ---------- CSS 解析 ---------- */
function parseCssBlocks(source) {
  const blocks = []
  for (const match of source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, ' ')
    const decls = {}
    for (const part of match[2].split(';')) {
      const index = part.indexOf(':')
      if (index < 0) continue
      const rawKey = part.slice(0, index).trim().toLowerCase()
      if (!rawKey.startsWith('--')) continue
      decls[rawKey.slice(2)] = part.slice(index + 1).trim().replace(/\s+/g, ' ')
    }
    if (Object.keys(decls).length > 0) blocks.push({ selector, decls })
  }
  return blocks
}

const adminCss = readFileSync(path.join(root, 'src/styles/admin.css'), 'utf8')
const portalCss = readFileSync(path.join(root, 'src/styles/portal.css'), 'utf8')
const foundationCss = readFileSync(path.join(root, 'src/styles/foundation.css'), 'utf8')
const adminBlocks = parseCssBlocks(adminCss)
const portalBlocks = parseCssBlocks(portalCss)

const THEME_IDS = ['studio-slate', 'warm-editorial', 'nordic-emerald']

/* ---------- 令牌词表 ---------- */
const ADMIN_TOKENS = [
  'admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle', 'admin-selected', 'admin-sidebar',
  'admin-ink', 'admin-ink-muted', 'admin-on-accent', 'admin-on-danger',
  'admin-line', 'admin-line-strong', 'admin-focus',
  'admin-accent', 'admin-accent-hover', 'admin-accent-text',
  'admin-success', 'admin-warning', 'admin-danger', 'admin-danger-hover', 'admin-info',
  'admin-chart-1', 'admin-chart-2', 'admin-chart-3', 'admin-chart-4', 'admin-chart-5',
  'admin-scrim', 'admin-soft-mix', 'admin-elevation-card', 'admin-elevation-float', 'admin-elevation-top',
]
const PORTAL_TOKENS = [
  'portal-paper', 'portal-card', 'portal-inset', 'portal-wash', 'portal-inverse',
  'portal-ink', 'portal-ink-soft', 'portal-on-brand', 'portal-on-inverse', 'portal-on-inverse-soft',
  'portal-rule', 'portal-rule-strong', 'portal-inverse-rule', 'portal-focus',
  'portal-brand', 'portal-brand-hover', 'portal-brand-ink', 'portal-highlight',
  'portal-success', 'portal-warning', 'portal-danger', 'portal-danger-hover', 'portal-info', 'portal-on-danger',
  'portal-scrim', 'portal-soft-mix', 'portal-elevation-card', 'portal-elevation-float', 'portal-elevation-top',
]
const CONTRACT_TOKENS = [
  'canvas', 'surface', 'raised', 'field', 'well', 'subtle', 'selected', 'sidebar',
  'ink', 'ink-muted', 'on-accent', 'on-danger',
  'line', 'line-strong', 'focus',
  'accent', 'accent-hover', 'accent-text',
  'success', 'warning', 'danger', 'danger-hover', 'info',
  'scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top',
  'surface-display-font', 'surface-radius-sm', 'surface-radius-md', 'surface-radius-lg', 'surface-radius-xl',
  'duration-fast', 'duration-base', 'duration-slow', 'duration-reveal',
  'stagger', 'motion-distance', 'ease-enter', 'ease-exit',
]

function blocksForTheme(blocks, id, mode) {
  return blocks.filter((block) => {
    if (!block.selector.includes(`[data-theme='${id}']`)) return false
    const isDark = /\.dark/.test(block.selector)
    return mode === 'dark' ? isDark : !isDark
  })
}

function readSurfaceTokens(blocks, sourceName, id, mode, expectedKeys) {
  const matched = blocksForTheme(blocks, id, mode)
  if (matched.length === 0) {
    fail(`${sourceName}: 缺少 ${id} × ${mode} 块`)
    return {}
  }
  const decls = Object.assign({}, ...matched.map((block) => block.decls))
  for (const token of expectedKeys) {
    if (!(token in decls)) fail(`${sourceName}: ${id} × ${mode} 缺少 --${token}`)
  }
  for (const key of Object.keys(decls)) {
    if (!expectedKeys.includes(key)) fail(`${sourceName}: ${id} × ${mode} 多出 --${key}（两个表面的词表不得混用）`)
  }
  return decls
}

const admin = {}
const portal = {}
for (const id of THEME_IDS) {
  admin[id] = {
    light: readSurfaceTokens(adminBlocks, 'admin.css', id, 'light', ADMIN_TOKENS),
    dark: readSurfaceTokens(adminBlocks, 'admin.css', id, 'dark', ADMIN_TOKENS),
  }
  portal[id] = {
    light: readSurfaceTokens(portalBlocks, 'portal.css', id, 'light', PORTAL_TOKENS),
    dark: readSurfaceTokens(portalBlocks, 'portal.css', id, 'dark', PORTAL_TOKENS),
  }
}

/* ---------- 契约绑定检查 ---------- */
function contractBlock(blocks, selector) {
  return Object.assign({}, ...blocks.filter((block) => block.selector === selector).map((block) => block.decls))
}
const adminContract = contractBlock(adminBlocks, ':root')
const portalContract = contractBlock(portalBlocks, "[data-surface='portal']")
for (const token of CONTRACT_TOKENS) {
  if (!(token in adminContract)) fail(`admin.css: :root 契约绑定缺少 --${token}`)
  if (!(token in portalContract)) fail(`portal.css: [data-surface='portal'] 契约绑定缺少 --${token}`)
}
for (const [key, value] of Object.entries(adminContract)) {
  if (key.startsWith('admin-')) continue
  if (
    !value.startsWith('var(--admin-') &&
    !value.startsWith('var(--stack-') &&
    !value.startsWith('var(--ease-') &&
    !/^\d+px$/.test(value)
  ) {
    fail(`admin.css: 契约 --${key} 绑定值 ${value} 必须引用 Admin 令牌、地基原语（字体 / 缓动）或像素值`)
  }
}
for (const [key, value] of Object.entries(portalContract)) {
  if (key.startsWith('portal-')) continue
  if (
    !value.startsWith('var(--portal-') &&
    !value.startsWith('var(--stack-') &&
    !value.startsWith('var(--ease-') &&
    !/^\d+px$/.test(value)
  ) {
    fail(`portal.css: 契约 --${key} 绑定值 ${value} 必须引用 Portal 令牌、地基原语（字体 / 缓动）或像素值`)
  }
}

/* ---------- 对比度 ---------- */
function luminance(hex) {
  const channels = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}
function contrast(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}
// 把半透明的 *-soft 叠在给定表面上的等效色（sRGB 近似；真实渲染另由浏览器验证兜底）
function composite(base, overlay, alpha) {
  const toRgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
  const rgb = toRgb(base).map((value, i) => Math.round(value * (1 - alpha) + toRgb(overlay)[i] * alpha))
  return `#${rgb.map((value) => value.toString(16).padStart(2, '0')).join('')}`
}

const TEXT_MIN = 4.5
const NON_TEXT_MIN = 3
const CONTRAST_CHECKS = []

function checkPair(label, decls, fg, bg, min) {
  const fgHex = decls[fg]
  const bgHex = decls[bg]
  if (!fgHex || !bgHex) {
    fail(`${label} 缺少 ${fg} 或 ${bg}`)
    return
  }
  const value = contrast(fgHex, bgHex)
  CONTRAST_CHECKS.push(value)
  if (value < min) {
    fail(`对比度不足: ${label} ${fg} on ${bg} = ${value.toFixed(2)}:1（要求 ≥ ${min}:1）`)
  }
}
function checkSoft(label, decls, fg, surface, alpha) {
  const soft = composite(decls[surface], decls[fg], alpha)
  const value = contrast(decls[fg], soft)
  CONTRAST_CHECKS.push(value)
  if (value < TEXT_MIN) {
    fail(`对比度不足: ${label} ${fg} on ${fg}-soft / ${surface} = ${value.toFixed(2)}:1（要求 ≥ ${TEXT_MIN}:1）`)
  }
}

/* Admin：沿用工作台允许配对矩阵 */
const ADMIN_SURFACES = ['admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle', 'admin-selected', 'admin-sidebar']
const ADMIN_SOFT_SURFACES = ['admin-surface', 'admin-canvas', 'admin-raised', 'admin-field', 'admin-well', 'admin-subtle']
const ADMIN_TEXT_FG = ['admin-ink', 'admin-ink-muted', 'admin-accent-text', 'admin-success', 'admin-warning', 'admin-danger', 'admin-info']
const ADMIN_SOFT_FG = ['admin-accent-text', 'admin-success', 'admin-warning', 'admin-danger', 'admin-info']

for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    const decls = admin[id][mode]
    const label = `admin × ${id} × ${mode}`
    const alpha = Number.parseFloat(decls['admin-soft-mix']) / 100
    for (const surface of ADMIN_SURFACES) {
      for (const fg of ADMIN_TEXT_FG) checkPair(label, decls, fg, surface, TEXT_MIN)
    }
    for (const bg of ['admin-accent', 'admin-accent-hover']) checkPair(label, decls, 'admin-on-accent', bg, TEXT_MIN)
    for (const bg of ['admin-danger', 'admin-danger-hover']) checkPair(label, decls, 'admin-on-danger', bg, TEXT_MIN)
    for (const fg of ADMIN_SOFT_FG) {
      for (const surface of ADMIN_SOFT_SURFACES) checkSoft(label, decls, fg, surface, alpha)
    }
    for (const bg of ['admin-canvas', 'admin-surface']) checkPair(label, decls, 'admin-focus', bg, NON_TEXT_MIN)
    for (const bg of ['admin-canvas', 'admin-surface', 'admin-raised', 'admin-field', 'admin-well']) {
      checkPair(label, decls, 'admin-line-strong', bg, NON_TEXT_MIN)
    }
  }
}

/* Portal：编辑式表面允许配对矩阵 */
const PORTAL_SURFACES = ['portal-paper', 'portal-card', 'portal-inset', 'portal-wash']
const PORTAL_TEXT_FG = [
  'portal-ink', 'portal-ink-soft', 'portal-brand-ink', 'portal-highlight',
  'portal-success', 'portal-warning', 'portal-danger', 'portal-info',
]
const PORTAL_SOFT_FG = ['portal-brand-ink', 'portal-highlight', 'portal-success', 'portal-warning', 'portal-danger', 'portal-info']
const PORTAL_SOFT_SURFACES = ['portal-paper', 'portal-card']

for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    const decls = portal[id][mode]
    const label = `portal × ${id} × ${mode}`
    const alpha = Number.parseFloat(decls['portal-soft-mix']) / 100
    for (const surface of PORTAL_SURFACES) {
      for (const fg of PORTAL_TEXT_FG) checkPair(label, decls, fg, surface, TEXT_MIN)
    }
    for (const bg of ['portal-brand', 'portal-brand-hover']) checkPair(label, decls, 'portal-on-brand', bg, TEXT_MIN)
    for (const bg of ['portal-danger', 'portal-danger-hover']) checkPair(label, decls, 'portal-on-danger', bg, TEXT_MIN)
    for (const bg of ['portal-paper', 'portal-card']) {
      checkPair(label, decls, 'portal-focus', bg, NON_TEXT_MIN)
      checkPair(label, decls, 'portal-rule-strong', bg, NON_TEXT_MIN)
    }
    checkPair(label, decls, 'portal-rule-strong', 'portal-inset', NON_TEXT_MIN)
    for (const fg of ['portal-on-inverse', 'portal-on-inverse-soft']) {
      checkPair(label, decls, fg, 'portal-inverse', TEXT_MIN)
    }
    for (const fg of PORTAL_SOFT_FG) {
      for (const surface of PORTAL_SOFT_SURFACES) checkSoft(label, decls, fg, surface, alpha)
    }
  }
}

/* ---------- 表面分叉检查：两套令牌不能只是改个前缀 ---------- */
const DIVERGENCE_RULES = [
  ['主色（admin accent vs portal brand）', 'admin-accent', 'portal-brand'],
  ['主色文字（admin accent-text vs portal brand-ink）', 'admin-accent-text', 'portal-brand-ink'],
  ['页面底色（admin canvas vs portal paper）', 'admin-canvas', 'portal-paper'],
  ['卡片表面（admin surface vs portal card）', 'admin-surface', 'portal-card'],
  ['软底混合比例（admin soft-mix vs portal soft-mix）', 'admin-soft-mix', 'portal-soft-mix'],
]
for (const id of THEME_IDS) {
  for (const mode of ['light', 'dark']) {
    for (const [label, adminKey, portalKey] of DIVERGENCE_RULES) {
      const a = (admin[id][mode][adminKey] ?? '').toLowerCase()
      const p = (portal[id][mode][portalKey] ?? '').toLowerCase()
      if (a === p) fail(`表面未分叉: ${id} × ${mode} ${label} 取值相同（${a}）`)
    }
  }
}
if (adminContract['surface-radius-md'] === portalContract['surface-radius-md']) {
  fail('表面未分叉: Admin 与 Portal 的圆角档位相同（rounded-md 必须解析为不同值）')
}
if (adminContract['surface-display-font'] === portalContract['surface-display-font']) {
  fail('表面未分叉: Admin 与 Portal 的标题字体相同（font-display 必须解析为不同字体）')
}
// 动效契约同样按表面分叉：同一共享原语在两边节奏不同、行为一致
if (adminContract['duration-base'] === portalContract['duration-base']) {
  fail('表面未分叉: Admin 与 Portal 的动效基础时长相同（--duration-base 必须解析为不同值）')
}
if (adminContract['ease-enter'] === portalContract['ease-enter']) {
  fail('表面未分叉: Admin 与 Portal 的入场缓动相同（--ease-enter 必须解析为不同值）')
}
// foundation.css 不得出现语义颜色值（只放原语与契约映射）
if (/--(?:admin|portal)-[a-z-]+\s*:\s*#/.test(foundationCss)) {
  fail('foundation.css: 语义颜色令牌必须留在 admin.css / portal.css，不得写进共享地基')
}

/* ---------- 源码守卫 ---------- */
function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

const sourceFiles = walk(path.join(root, 'src')).filter((file) => /\.(tsx?|css)$/.test(file))
const rel = (file) => path.relative(root, file).replace(/\\/g, '/')

// 动效令牌不得是死令牌：animations.css 注册的 @theme 动画必须在源码里被使用
const animationsCss = readFileSync(path.join(root, 'src/styles/animations.css'), 'utf8')
const tsxSources = sourceFiles
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')
for (const match of animationsCss.matchAll(/--animate-([a-z0-9-]+)\s*:/g)) {
  const name = match[1]
  if (!new RegExp(`animate-${name}(?![\\w-])`).test(tsxSources)) {
    fail(`死令牌: animations.css 注册了 --animate-${name}，但源码里没有任何 animate-${name} 使用`)
  }
}
// 减弱动效必须同时有 CSS 规则与运行时写入者（MotionProvider 写 html[data-motion]）
if (!animationsCss.includes("html[data-motion='reduced']")) {
  fail("减弱动效缺失: animations.css 必须提供 html[data-motion='reduced'] 规则")
}
if (!tsxSources.includes('dataset.motion')) {
  fail('减弱动效缺失: 源码里没有写入 html[data-motion] 的运行时（MotionProvider）')
}

// 已登记的任意 Tailwind 值例外（key 为相对路径）。新增前先查例外协议并同步 docs。
const ARBITRARY_ALLOWLIST = {
  'src/components/ui/Button.tsx': ['active:scale-[0.98]'],
  'src/components/ui/Dialog.tsx': ['max-h-[min(86dvh,52rem)]', '[&_svg]:size-4'],
  'src/components/ui/DropdownMenu.tsx': ['[&_svg]:size-4'],
  'src/components/ui/fieldStyles.ts': [
    'focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--focus)_20%,transparent)]',
    'focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--danger)_var(--soft-mix),transparent)]',
  ],
  'src/components/ui/SearchField.tsx': ['[&::-webkit-search-cancel-button]:appearance-none'],
  'src/pages/admin/ProjectList.tsx': [
    'grid-cols-[minmax(0,1fr)_auto]',
    'md:grid-cols-[minmax(0,1fr)_84px_156px_32px]',
  ],
  'src/pages/AdminPage.tsx': [
    'xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]',
    'md:grid-cols-[minmax(0,1fr)_84px_156px_32px]',
  ],
}

const COLOR_ALLOW = new Set(['src/constants/theme.ts'])
const THEME_ID_ALLOW = new Set(['src/constants/theme.ts', 'src/types/theme.ts'])
const IMPORTANT_ALLOW = new Set(['src/styles/animations.css'])
const SURFACE_ATTR_ALLOW = new Set([
  'src/app/router.tsx',
  'src/pages/PortalPage.tsx',
  'src/components/layouts/AppShell.tsx',
])
const PRIMITIVE_FILES = new Set([
  'Button.tsx',
  'Input.tsx',
  'Textarea.tsx',
  'Select.tsx',
  'SearchField.tsx',
  'Badge.tsx',
  'Dialog.tsx',
  'DropdownMenu.tsx',
  'SegmentedControl.tsx',
  'Accordion.tsx',
  'fieldStyles.ts',
])
const ARBITRARY_RE =
  /(?:^|[\s'"`])((?:[a-z][a-z0-9-]*:)*!?-?(?:[a-z][a-z0-9-]*-\[[^\]\s]+\][a-z0-9:_/.-]*|\[[^\]\s]+\][a-z0-9:_/.-]*))/g

const CONTRACT_UTILITY_RE = new RegExp(
  `(?<![\\w-])(?:(?:[a-z-]+):)*(?:bg|text|border|divide|ring|outline|fill|stroke|from|via|to|decoration|placeholder|caret|accent)-(${[
    'canvas', 'surface', 'raised', 'field', 'well', 'subtle', 'selected', 'sidebar',
    'ink-muted', 'ink', 'on-accent', 'on-danger',
    'line-strong', 'line', 'focus',
    'accent-hover', 'accent-text', 'accent-soft', 'accent',
    'success-soft', 'success', 'warning-soft', 'warning', 'danger-hover', 'danger-soft', 'danger', 'info-soft', 'info',
    'scrim', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5',
  ].join('|')})(?![\\w-])|(?<![\\w-])(?:(?:[a-z-]+):)*shadow-(?:card|float|top)(?![\\w-])`,
  'g',
)
const SURFACE_UTILITY_RE = /(?<![\w-])(?:(?:[a-z-]+):)*(?:bg|text|border|divide|ring|outline|fill|stroke|from|via|to|decoration|placeholder|caret|accent|shadow|font|rounded)-(portal|admin)-[a-z0-9-]+/g

function ownership(relative) {
  if (
    relative === 'src/pages/PortalPage.tsx' ||
    relative.startsWith('src/pages/portal/') ||
    relative === 'src/pages/ModelPage.tsx' ||
    relative.startsWith('src/pages/model/')
  ) {
    return 'portal'
  }
  if (
    relative === 'src/pages/AdminPage.tsx' ||
    relative.startsWith('src/pages/admin/') ||
    relative.startsWith('src/components/layouts/')
  ) {
    return 'admin'
  }
  if (relative.startsWith('src/components/ui/') || relative.startsWith('src/components/common/')) return 'shared'
  return null
}

for (const file of sourceFiles) {
  const relative = rel(file)
  const text = readFileSync(file, 'utf8')
  const base = path.basename(file)
  const isStyle = relative.startsWith('src/styles/')
  const isThemeMeta = COLOR_ALLOW.has(relative)

  if (!isStyle && !isThemeMeta) {
    for (const match of text.matchAll(/(?:#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\()/g)) {
      fail(`裸色值: ${relative} 出现 ${match[0]}`)
    }
  }

  if (!IMPORTANT_ALLOW.has(relative)) {
    const count = text.match(/!important/g)?.length ?? 0
    if (count > 0) fail(`!important 越界: ${relative} 出现 ${count} 处（仅允许 animations.css 的减弱动效覆盖）`)
  }

  if (!isStyle) {
    if (/<style[\s>]/.test(text)) fail(`局部样式块: ${relative} 不允许写 <style>`)
    for (const match of text.matchAll(/['"]--[a-z][\w-]*['"]\s*\]?\s*:|(?<![-\w])--[a-z][\w-]*\s*:/g)) {
      fail(`局部 CSS 变量: ${relative} 出现 ${match[0]}（令牌只在 src/styles/ 维护）`)
    }
    if (!THEME_ID_ALLOW.has(relative)) {
      for (const match of text.matchAll(
        /['"`](?:studio-slate|warm-editorial|nordic-emerald)['"`]|(?:theme|preset|dataset\.theme)\s*===?\s*['"](?:studio-slate|warm-editorial|nordic-emerald)['"]/g,
      )) {
        fail(`按主题 id 写分支: ${relative} 出现 ${match[0]}（改用语义令牌或 THEMES 元数据）`)
      }
    }
    if (/data-surface=/.test(text) && !SURFACE_ATTR_ALLOW.has(relative)) {
      fail(`表面作用域越界: ${relative} 声明了 data-surface（只允许 router / PortalPage / AppShell 设置）`)
    }
  }

  if (!relative.startsWith('src/styles/') && /\.tsx?$/.test(file)) {
    const allowed = new Set(ARBITRARY_ALLOWLIST[relative] ?? [])
    const found = new Set()
    for (const match of text.matchAll(ARBITRARY_RE)) {
      const token = match[1]
      // [attr]:not(...) / [role=...] 是选择器或 TS 代码，不是 Tailwind 任意值；
      // [padding:13px] 这类括号内含冒号的任意属性必须保留并拦截
      const bracketEnd = token.startsWith('[') ? token.indexOf(']') : -1
      const insideBracket = bracketEnd > 0 ? token.slice(1, bracketEnd) : ''
      if (
        token.startsWith('[') &&
        !token.startsWith('[&') &&
        !token.startsWith('[@') &&
        !insideBracket.includes(':')
      ) {
        continue
      }
      found.add(token)
    }
    for (const token of found) {
      if (!allowed.has(token)) fail(`未登记的任意值: ${relative} 出现 ${token}（改用标准尺度，或登记例外）`)
    }

    /* 表面命名空间守卫 */
    const owner = ownership(relative)
    if (owner) {
      for (const match of text.matchAll(SURFACE_UTILITY_RE)) {
        const target = match[1]
        if (owner === 'portal' && target === 'admin') {
          fail(`跨表面误用: ${relative} 出现 Admin 令牌类 ${match[0]}（Portal 文件只能使用 portal-* 或共享原语）`)
        }
        if (owner === 'admin' && target === 'portal') {
          fail(`跨表面误用: ${relative} 出现 Portal 令牌类 ${match[0]}（Admin 文件只能使用 admin-* 或共享原语）`)
        }
        if (owner === 'shared') {
          fail(`共享原语越界: ${relative} 出现表面专属令牌类 ${match[0]}（共享原语只能消费契约角色）`)
        }
      }
      if (owner !== 'shared') {
        for (const match of text.matchAll(CONTRACT_UTILITY_RE)) {
          fail(
            `契约类越界: ${relative} 出现契约颜色/阴影类 ${match[0]}（页面必须使用 ${owner}-* 表面令牌；契约角色只给共享原语）`,
          )
        }
      }
      if (owner === 'shared' && /font-editorial|text-portal-|duration-reveal|portal-halo/.test(text)) {
        fail(`共享原语越界: ${relative} 使用了 Portal 专属工具类（编辑体 / 展示字号 / 揭示动效 / 纸面光晕）`)
      }
    }
  }
}

for (const file of sourceFiles) {
  const relative = rel(file)
  if (PRIMITIVE_FILES.has(path.basename(file)) && !relative.startsWith('src/components/ui/')) {
    fail(`重复原语: ${relative} 与 components/ui 共享原语同名；请复用或重命名，禁止 fork`)
  }
}

// 表单字号 ≥16px（防 iOS / iPadOS Safari 聚焦自动放大）是 Hard Floor，固化为回归守卫
const fieldStyles = readFileSync(path.join(root, 'src/components/ui/fieldStyles.ts'), 'utf8')
if (!fieldStyles.includes('text-base') || /\btext-sm\b/.test(fieldStyles)) {
  fail('表单字号回归: fieldStyles.ts 必须使用 text-base（≥16px），不得回退到 text-sm')
}

/* ---------- 汇总 ---------- */
if (errors.length > 0) {
  console.error(`设计系统护栏未通过（${errors.length} 项）：`)
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `设计系统护栏通过：Admin / Portal 两个表面 × 3 套主题 × 浅/暗，${CONTRAST_CHECKS.length} 组对比度全部达标；` +
    '表面令牌已分叉、契约绑定完整；源码无裸色值 / 局部令牌 / 主题分支 / 跨表面误用 / 越界 !important / 未登记任意值 / 重复原语',
)
