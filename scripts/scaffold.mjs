#!/usr/bin/env node
// 把本骨架复制为新项目：排除运行产物，替换项目身份点，打印剩余清单。
// 机械复制零 token；AI 只应把 token 花在业务层（见 README「落地新项目」）。
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { exit } from 'node:process'
import { fileURLToPath } from 'node:url'

const skeletonRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const args = process.argv.slice(2)
const target = args[0]
const flag = (key) => {
  const i = args.indexOf(key)
  return i >= 0 && i + 1 < args.length ? args[i + 1] : undefined
}

const name = flag('--name') ?? 'Skeleton'
const description =
  flag('--description') ??
  'React 19 · Vite 8 · Tailwind CSS v4 前端骨架。不绑定第三方 UI 库，Portal / Admin 独立令牌层，三套主题 × 明暗开箱即用。'
// package.json 的 name 必须符合 npm 规则（小写、URL 安全）；显示名不受限
const pkgName =
  name
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'app'

if (!target) {
  console.error('用法: node scripts/scaffold.mjs <目标目录> [--name 项目名] [--description 描述]')
  exit(1)
}
const targetDir = resolve(target)
if (existsSync(targetDir)) {
  console.error(`目标目录已存在: ${targetDir}`)
  exit(1)
}

// node_modules / dist / .git 是运行产物；.playwright-mcp 是本地预览留下的临时截图与日志。
// package-lock.json 必须带走：骨架的价值是已验证的锁定依赖，新安装才能复现
// （实测排除 lock 后现场解析传递依赖会撞上上游 ETARGET）
const EXCLUDED = new Set(['node_modules', 'dist', '.git', '.playwright-mcp'])
cpSync(skeletonRoot, targetDir, {
  recursive: true,
  filter: (src) => !EXCLUDED.has(src.split(/[\\/]/).pop()),
})

// 转义进 TS 单引号字符串 / HTML 文本的特殊字符，避免名称或描述破坏源码
const tsString = (value) =>
  `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ')}'`
const htmlText = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const htmlAttr = (value) => htmlText(value).replace(/"/g, '&quot;')

// 替换项目身份点（对应 README「落地新项目」第 1-2 条）；用函数式 replacement 避免描述里的 `$&` 被当成替换模式
// 注意 site.ts 的 description 跨行书写，正则要用 \s* 跨行匹配
const rewrite = (file, pattern, to) => {
  const p = resolve(targetDir, file)
  writeFileSync(p, readFileSync(p, 'utf8').replace(pattern, () => to))
}
rewrite('package.json', /"name": "[^"]*"/, `"name": "${pkgName}"`)
rewrite('package-lock.json', /"name": "react-vite"/g, `"name": "${pkgName}"`)
rewrite('index.html', /<title>[^<]*<\/title>/, `<title>${htmlText(name)}</title>`)
rewrite(
  'index.html',
  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
  `<meta\n      name="description"\n      content="${htmlAttr(description)}"\n    />`,
)
rewrite('src/constants/site.ts', /name: '[^']*'/, `name: ${tsString(name)}`)
rewrite(
  'src/constants/site.ts',
  /description:\s*'[^']*'/,
  `description: ${tsString(description)}`,
)

console.log(`已创建 ${targetDir}（来源：骨架 ${skeletonRoot}）
项目身份已写入：package.json(name=${pkgName}) / index.html / src/constants/site.ts

剩余几步（详见 docs/guides/01-getting-started.md，AI 只应在这里花 token）：
1. src/pages/PortalPage.tsx（pages/portal/）与 src/pages/AdminPage.tsx（pages/admin/）及 src/app/router.tsx 换成真实页面与路由
2. docs/reference/current-state.md 填成你的项目状态，再按 docs/README.md 补充 guides/ reference/ decisions/
3. 如需换主题气质：按 docs/reference/themes.md §1 为 Portal 与 Admin 分别推导，同步 src/styles/admin.css、src/styles/portal.css、docs/reference/themes.md、src/constants/theme.ts 与 index.html，运行 npm run check:themes 与 npm run check:ui 校验

验证：cd ${target} && npm install && npm run build`)
