#!/usr/bin/env node
/**
 * 主题与表面令牌一致性校验：以 src/styles/admin.css 与 src/styles/portal.css 为源，
 * 核对 docs/reference/themes.md、src/constants/theme.ts（按表面的 THEMES[].preview）
 * 以及 index.html 防闪烁脚本是否同步。
 *
 * 不引入生成步骤，但让手工维护的多处副本可以被一条命令证伪；npm run build 会先执行本脚本。
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const read = (rel) => readFileSync(path.join(root, rel), 'utf8')
const errors = []
const fail = (message) => errors.push(message)
const norm = (value) => value.toLowerCase().replace(/\s+/g, ' ').trim()
const hex = (value) => value.toLowerCase()

const THEME_IDS = ['studio-slate', 'warm-editorial', 'nordic-emerald']
const SURFACES = ['portal', 'admin']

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
const TOKENS = { portal: PORTAL_TOKENS, admin: ADMIN_TOKENS }
const STRUCT_TOKENS = ['scrim', 'soft-mix', 'elevation-card', 'elevation-float', 'elevation-top']
const colorTokens = (surface) => TOKENS[surface].filter((token) => !STRUCT_TOKENS.some((key) => token.endsWith(`-${key}`)))
const PREVIEW_TOKENS = {
  portal: {
    canvas: 'portal-paper',
    surface: 'portal-card',
    inset: 'portal-inset',
    accent: 'portal-brand-ink',
    line: 'portal-rule',
  },
  admin: {
    canvas: 'admin-canvas',
    surface: 'admin-surface',
    inset: 'admin-well',
    accent: 'admin-accent-text',
    line: 'admin-line',
  },
}
const PREVIEW_KEYS = ['canvas', 'surface', 'inset', 'accent', 'line']

const css = {
  portal: read('src/styles/portal.css'),
  admin: read('src/styles/admin.css'),
}
const docs = read('docs/reference/themes.md')
const themeTs = read('src/constants/theme.ts')
const indexHtml = read('index.html')

const stripCssComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '')

function parseCssBlocks(source) {
  const blocks = []
  for (const match of stripCssComments(source).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, ' ')
    const decls = {}
    for (const part of match[2].split(';')) {
      const index = part.indexOf(':')
      if (index < 0) continue
      const key = part.slice(0, index).trim().toLowerCase()
      if (!key.startsWith('--')) continue
      decls[key.slice(2)] = part.slice(index + 1).trim().replace(/\s+/g, ' ')
    }
    if (Object.keys(decls).length > 0) blocks.push({ selector, decls })
  }
  return blocks
}

const cssBlocks = {
  portal: parseCssBlocks(css.portal),
  admin: parseCssBlocks(css.admin),
}

/* ---------- 1. 两个表面各 3 套主题 × 浅/暗 ---------- */
const source = { portal: {}, admin: {} }
for (const surface of SURFACES) {
  for (const id of THEME_IDS) {
    source[surface][id] = {}
    for (const mode of ['light', 'dark']) {
      const matched = cssBlocks[surface].filter((block) => {
        if (!block.selector.includes(`[data-theme='${id}']`)) return false
        const isDark = /\.dark/.test(block.selector)
        return mode === 'dark' ? isDark : !isDark
      })
      if (matched.length === 0) {
        fail(`${surface}.css: 缺少 ${id} × ${mode} 块`)
        source[surface][id][mode] = {}
        continue
      }
      const decls = Object.assign({}, ...matched.map((block) => block.decls))
      for (const token of TOKENS[surface]) {
        if (!(token in decls)) fail(`${surface}.css: ${id} × ${mode} 缺少 --${token}`)
      }
      for (const key of Object.keys(decls)) {
        if (!TOKENS[surface].includes(key)) fail(`${surface}.css: ${id} × ${mode} 多出 --${key}`)
      }
      source[surface][id][mode] = decls
    }
  }
}

/* ---------- 2. docs/reference/themes.md ---------- */
function markdownSection(sourceText, heading) {
  const start = sourceText.indexOf(heading)
  if (start < 0) return ''
  const rest = sourceText.slice(start + heading.length)
  const next = rest.search(/\r?\n## /)
  return next < 0 ? rest : rest.slice(0, next)
}

function findTable(sectionText, headerMatches) {
  const lines = sectionText.split(/\r?\n/).map((line) => line.trim())
  const tables = []
  let current = []
  for (const line of lines) {
    if (line.startsWith('|') && line.endsWith('|')) current.push(line)
    else if (current.length > 0) {
      tables.push(current)
      current = []
    }
  }
  if (current.length > 0) tables.push(current)
  const splitRow = (line) => line.slice(1, -1).split('|').map((cell) => cell.trim())
  for (const table of tables) {
    const header = splitRow(table[0])
    if (!headerMatches(header)) continue
    const rows = table.slice(2).map((line) => {
      const cells = splitRow(line)
      return { cells, at: (name) => cells[header.indexOf(name)] ?? '' }
    })
    return { header, rows }
  }
  return null
}

const extractHex = (cell) => [...cell.matchAll(/#[0-9a-fA-F]{6}/g)].map((match) => match[0].toLowerCase())
const plain = (cell) => cell.replace(/`/g, '').trim()

// §4–§7 四个令牌表：Portal 浅/暗、Admin 浅/暗
for (const surface of SURFACES) {
  for (const [label, mode] of [['浅色', 'light'], ['暗色', 'dark']]) {
    const sectionNo = surface === 'portal' ? (mode === 'light' ? 4 : 5) : mode === 'light' ? 6 : 7
    const heading = `## ${sectionNo} · ${surface === 'portal' ? 'Portal' : 'Admin'} ${label}值`
    const section = markdownSection(docs, heading)
    const table = findTable(section, (header) => header[0] === '令牌')
    if (!table) {
      fail(`docs/reference/themes.md: 未找到「${heading}」令牌表`)
      continue
    }
    const seen = new Set()
    for (const row of table.rows) {
      const token = plain(row.cells[0]).replace(/^--/, '')
      if (!colorTokens(surface).includes(token)) {
        fail(`docs/reference/themes.md「${heading}」: 未知令牌 ${token}`)
        continue
      }
      seen.add(token)
      for (const id of THEME_IDS) {
        const index = table.header.indexOf(id)
        if (index < 0) {
          fail(`docs/reference/themes.md「${heading}」: 缺少主题列 ${id}`)
          continue
        }
        const docValue = extractHex(row.cells[index])[0]
        const sourceValue = hex(source[surface][id][mode][token] ?? '')
        if (docValue !== sourceValue) {
          fail(`docs/reference/themes.md「${heading}」: ${id} ${token} 为 ${docValue ?? '缺失'}，${surface}.css 为 ${sourceValue}`)
        }
      }
    }
    for (const token of colorTokens(surface)) {
      if (!seen.has(token)) fail(`docs/reference/themes.md「${heading}」: 缺少令牌行 ${token}`)
    }
  }
}

// §8 结构令牌表（scrim / soft-mix / elevation）
{
  const section = markdownSection(docs, '## 8 · 结构令牌')
  const table = findTable(section, (header) => header[0] === '表面' && header[1] === '明暗' && header[2] === '主题')
  if (!table) {
    fail('docs/reference/themes.md: 未找到 §8 结构令牌表')
  } else {
    for (const surface of SURFACES) {
      for (const [label, mode] of [['浅色', 'light'], ['暗色', 'dark']]) {
        for (const id of THEME_IDS) {
          const row = table.rows.find(
            (entry) => plain(entry.cells[0]) === surface && entry.cells[1] === label && plain(entry.cells[2]) === id,
          )
          if (!row) {
            fail(`docs/reference/themes.md §8: 缺少 ${surface} × ${label} × ${id} 行`)
            continue
          }
          for (const token of STRUCT_TOKENS) {
            const index = table.header.indexOf(token)
            if (index < 0) {
              fail(`docs/reference/themes.md §8: 缺少列 ${token}`)
              continue
            }
            const docValue = norm(plain(row.cells[index]))
            const sourceValue = norm(source[surface][id][mode][`${surface}-${token}`] ?? '')
            if (docValue !== sourceValue) {
              fail(`docs/reference/themes.md §8: ${surface} × ${label} × ${id} ${token} 为 ${docValue}，应为 ${sourceValue}`)
            }
          }
        }
      }
    }
  }
}

// §9 切换器预览色板
{
  const section = markdownSection(docs, '## 9 · 切换器预览色板')
  const table = findTable(section, (header) => header[0] === '表面' && header[1] === '明暗')
  if (!table) {
    fail('docs/reference/themes.md: 未找到 §9 预览色板表')
  } else {
    for (const surface of SURFACES) {
      for (const [label, mode] of [['浅色', 'light'], ['暗色', 'dark']]) {
        for (const id of THEME_IDS) {
          const row = table.rows.find(
            (entry) => plain(entry.cells[0]) === surface && entry.cells[1] === label && plain(entry.cells[2]) === id,
          )
          if (!row) {
            fail(`docs/reference/themes.md §9: 缺少 ${surface} × ${label} × ${id} 行`)
            continue
          }
          PREVIEW_KEYS.forEach((key, index) => {
            const docValue = extractHex(row.cells[index + 3])[0]
            const sourceValue = hex(source[surface][id][mode][PREVIEW_TOKENS[surface][key]] ?? '')
            if (docValue !== sourceValue) {
              fail(`docs/reference/themes.md §9: ${surface} × ${label} × ${id} ${key} 为 ${docValue ?? '缺失'}，应为 ${sourceValue}`)
            }
          })
        }
      }
    }
  }
}

/* ---------- 3. constants/theme.ts ---------- */
const themesBlock = themeTs.match(/export const THEMES[^=]*=\s*\[([\s\S]*?)\n\]/)?.[1] ?? ''
if (!themesBlock) fail('constants/theme.ts: 未找到 THEMES 数组')

function balancedBlock(text, startMarker) {
  const start = text.indexOf(startMarker)
  if (start < 0) return ''
  const open = text.indexOf('{', start)
  if (open < 0) return ''
  let depth = 0
  for (let i = open; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1
    else if (text[i] === '}') {
      depth -= 1
      if (depth === 0) return text.slice(open + 1, i)
    }
  }
  return ''
}

const themeEntries = [...themesBlock.matchAll(/\n\s{2}\{\n\s{4}id: '([^']+)',/g)].map((match, index, all) => {
  const start = match.index
  const end = index + 1 < all.length ? all[index + 1].index : themesBlock.length
  return { id: match[1], body: themesBlock.slice(start, end) }
})
const tsThemeIds = themeEntries.map((entry) => entry.id)
if (tsThemeIds.join(',') !== THEME_IDS.join(',')) {
  fail(`constants/theme.ts: THEMES 主题顺序为 [${tsThemeIds.join(', ')}]，应为 [${THEME_IDS.join(', ')}]`)
}

for (const { id, body } of themeEntries) {
  if (!THEME_IDS.includes(id)) {
    fail(`constants/theme.ts: 未知主题 ${id}`)
    continue
  }
  const previewBody = balancedBlock(body, 'preview: {')
  if (!previewBody) {
    fail(`constants/theme.ts: ${id} 缺少 preview`)
    continue
  }
  for (const surface of SURFACES) {
    const surfaceBody = balancedBlock(previewBody, `${surface}: {`)
    if (!surfaceBody) {
      fail(`constants/theme.ts: ${id} preview 缺少 ${surface} 表面`)
      continue
    }
    for (const mode of ['light', 'dark']) {
      const modeBody = balancedBlock(surfaceBody, `${mode}: {`)
      if (!modeBody) {
        fail(`constants/theme.ts: ${id} preview.${surface} 缺少 ${mode}`)
        continue
      }
      const palette = Object.fromEntries(
        [...modeBody.matchAll(/(\w+): '(#[0-9a-fA-F]{6})'/g)].map((match) => [match[1], hex(match[2])]),
      )
      const keys = Object.keys(palette)
      if (keys.length !== PREVIEW_KEYS.length || PREVIEW_KEYS.some((key) => !keys.includes(key))) {
        fail(`constants/theme.ts: ${id} preview.${surface}.${mode} 字段为 [${keys.join(', ')}]，应为 [${PREVIEW_KEYS.join(', ')}]`)
      }
      for (const key of PREVIEW_KEYS) {
        const expected = hex(source[surface][id][mode][PREVIEW_TOKENS[surface][key]] ?? '')
        if (palette[key] !== expected) {
          fail(`constants/theme.ts: ${id} preview.${surface}.${mode}.${key} 为 ${palette[key]}，应为 ${expected}`)
        }
      }
    }
  }
}

const themeKey = themeTs.match(/export const THEME_STORAGE_KEY = '([^']+)'/)?.[1]
const modeKey = themeTs.match(/export const MODE_STORAGE_KEY = '([^']+)'/)?.[1]
for (const [label, key] of [['THEME_STORAGE_KEY', themeKey], ['MODE_STORAGE_KEY', modeKey]]) {
  if (!key) {
    fail(`constants/theme.ts: 缺少 ${label}`)
  } else if (!indexHtml.includes(`localStorage.getItem('${key}')`)) {
    fail(`index.html: 防闪烁脚本未读取 ${label}（${key}）`)
  }
}

/* ---------- 4. index.html 防闪烁主题白名单 ---------- */
{
  const validBlock = indexHtml.match(/var validThemes = \[([^\]]+)\]/)?.[1]
  if (!validBlock) {
    fail('index.html: 未找到 validThemes 白名单')
  } else {
    const validIds = [...validBlock.matchAll(/'([^']+)'/g)].map((match) => match[1])
    if (validIds.join(',') !== THEME_IDS.join(',')) {
      fail(`index.html: validThemes 为 [${validIds.join(', ')}]，应为 [${THEME_IDS.join(', ')}]`)
    }
  }
}

/* ---------- 汇总 ---------- */
if (errors.length > 0) {
  console.error(`主题一致性检查失败（${errors.length} 项）：`)
  for (const message of errors) console.error(`  - ${message}`)
  process.exit(1)
}

console.log(
  `主题一致性检查通过：Admin / Portal 两个表面 × ${THEME_IDS.length} 套主题 × 浅/暗 = ${SURFACES.length * THEME_IDS.length * 2} 组；` +
    'admin.css / portal.css / docs/reference/themes.md / THEMES.preview / index.html 全部一致',
)
