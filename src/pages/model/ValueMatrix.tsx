import { THEMES } from '@/constants/theme'
import type { SurfaceId } from '@/types/theme'
import { VALUE_GROUP_COUNT } from './modelContent'

interface LanguageColumn {
  id: 'editorial' | 'workbench'
  /** 当前实现里两个语言分别绑定的表面；色板取自 THEMES[].preview */
  surface: SurfaceId
  label: string
  note: string
}

const LANGUAGES: readonly LanguageColumn[] = [
  { id: 'editorial', surface: 'portal', label: 'editorial', note: '编辑式' },
  { id: 'workbench', surface: 'admin', label: 'workbench', note: '工作台' },
]

const MODES = [
  { id: 'light', label: '浅色' },
  { id: 'dark', label: '深色' },
] as const

const SWATCHES = [
  { key: 'canvas', label: '底' },
  { key: 'surface', label: '卡' },
  { key: 'inset', label: '凹槽' },
  { key: 'accent', label: '主色' },
  { key: 'line', label: '线' },
] as const

/** 12 组色值矩阵：语言 × 主题 × 明暗；结构参数按语言各一份，不在这里 */
export function ValueMatrix() {
  return (
    <div className="min-w-0">
      <p className="font-mono text-xs text-portal-ink-soft">
        {LANGUAGES.length} 语言 × {THEMES.length} 主题 × 2 明暗 = {VALUE_GROUP_COUNT} 组
      </p>

      <div className="mt-4 space-y-4">
        {THEMES.map((theme) => (
          <article
            key={theme.id}
            className="rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-editorial text-xl text-portal-ink">{theme.label}</h3>
              <p className="font-mono text-xs text-portal-ink-soft">{theme.hint}</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LANGUAGES.map((language) =>
                MODES.map((mode) => {
                  const palette = theme.preview[language.surface][mode.id]
                  return (
                    <div
                      key={`${language.id}-${mode.id}`}
                      className="min-w-0 rounded-lg border border-portal-rule bg-portal-inset p-3"
                    >
                      <p className="font-mono text-xs text-portal-ink">
                        {language.label} · {mode.label}
                      </p>
                      <span className="sr-only">
                        {theme.label} · {language.label} · {mode.label} 五色示意：底、卡、凹槽、主色、线
                      </span>
                      <div aria-hidden className="mt-2 flex items-center gap-1.5">
                        {SWATCHES.map((swatch) => (
                          <span
                            key={swatch.key}
                            title={swatch.label}
                            className="size-5 rounded-sm border"
                            style={{
                              backgroundColor: palette[swatch.key],
                              borderColor: palette.line,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )
                }),
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 border-t border-portal-rule pt-4 text-xs leading-5 text-portal-ink-soft">
        当前实现里 editorial 绑定 portal 表面、workbench 绑定 admin 表面，色板取自{' '}
        <code className="font-mono text-portal-ink">THEMES[].preview</code>；改名后一一对应。
        结构参数（字体 / 圆角 / 阴影 / 动效节奏）按语言各一份，不随主题或明暗变化。
      </p>
    </div>
  )
}
