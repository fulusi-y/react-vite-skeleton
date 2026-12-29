import { useState } from 'react'
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl'
import { DEFAULT_THEME, THEMES } from '@/constants/theme'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeId } from '@/types/theme'

const THEME_OPTIONS: readonly SegmentedOption<ThemeId>[] = THEMES.map((theme) => ({
  id: theme.id,
  label: theme.label,
}))

/**
 * 同一主题 id，两种表面：选一个主题，左右两块缩略界面分别取 Portal 与 Admin 的预览色板。
 * 色板来自 THEMES[].preview（与 portal.css / admin.css 同源）；换主题时色块用颜色过渡衔接，而不是硬切。
 */
export function SurfaceComparator() {
  const { resolvedMode } = useTheme()
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME)
  const theme = THEMES.find((item) => item.id === themeId) ?? THEMES[0]
  const portal = theme.preview.portal[resolvedMode]
  const admin = theme.preview.admin[resolvedMode]

  return (
    <div className="min-w-0 rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">同一主题 · 两种表面</p>
          <p className="mt-2 text-sm leading-6 text-portal-ink-soft">
            选一个主题 id，左右两块界面各自读取自己表面的令牌；切换时两边同时换色。
          </p>
        </div>
        <SegmentedControl
          ariaLabel="对比主题"
          options={THEME_OPTIONS}
          value={themeId}
          onChange={setThemeId}
          className="shrink-0"
          optionClassName="px-2.5"
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* 预览色值取自 THEMES[].preview.portal，与 portal.css 同源；仅用于主题示意 */}
        <figure className="min-w-0">
          <div
            className="relative h-36 overflow-hidden rounded-lg border transition-colors duration-base ease-enter sm:h-40"
            style={{ backgroundColor: portal.canvas, borderColor: portal.line }}
          >
            <div
              className="absolute inset-x-0 top-0 flex h-7 items-center justify-between border-b px-3 transition-colors duration-base ease-enter"
              style={{ backgroundColor: portal.canvas, borderColor: portal.line }}
            >
              <span
                className="h-1.5 w-10 rounded-full transition-colors duration-base ease-enter"
                style={{ backgroundColor: portal.accent }}
              />
              <span
                className="h-1.5 w-12 rounded-full transition-colors duration-base ease-enter"
                style={{ backgroundColor: portal.line }}
              />
            </div>
            <div className="absolute inset-x-3 top-11 bottom-3 flex gap-2.5">
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <span
                  className="h-2.5 w-3/4 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.accent }}
                />
                <span
                  className="h-1.5 w-full rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.line }}
                />
                <span
                  className="h-1.5 w-2/3 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.line }}
                />
                <span
                  className="mt-auto h-5 w-16 rounded-md transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.accent }}
                />
              </div>
              <div
                className="w-1/3 rounded-md border p-2 transition-colors duration-base ease-enter"
                style={{ backgroundColor: portal.surface, borderColor: portal.line }}
              >
                <span
                  className="block h-1.5 w-full rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.inset }}
                />
                <span
                  className="mt-1.5 block h-1.5 w-2/3 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: portal.line }}
                />
              </div>
            </div>
          </div>
          <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-portal-ink-soft">
            <span className="font-medium text-portal-ink">Portal</span>
            <span className="font-mono">paper / card / brand</span>
            <span>纸面、卡片、品牌色</span>
          </figcaption>
        </figure>

        {/* 预览色值取自 THEMES[].preview.admin，与 admin.css 同源；仅用于主题示意 */}
        <figure className="min-w-0">
          <div
            className="relative flex h-36 overflow-hidden rounded-lg border transition-colors duration-base ease-enter sm:h-40"
            style={{ backgroundColor: admin.canvas, borderColor: admin.line }}
          >
            <div
              className="flex w-12 shrink-0 flex-col gap-1.5 border-r p-2 transition-colors duration-base ease-enter"
              style={{ backgroundColor: admin.inset, borderColor: admin.line }}
            >
              <span
                className="size-2 rounded-full transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.accent }}
              />
              <span
                className="h-1 w-full rounded-full transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.line }}
              />
              <span
                className="h-1 w-full rounded-full transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.line }}
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
              <div className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-10 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.accent }}
                />
                <span
                  className="h-1.5 w-6 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.line }}
                />
              </div>
              <div
                className="flex min-h-0 flex-1 flex-col justify-center gap-1.5 rounded-md border p-2 transition-colors duration-base ease-enter"
                style={{ backgroundColor: admin.surface, borderColor: admin.line }}
              >
                <span
                  className="h-1.5 w-4/5 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.line }}
                />
                <span
                  className="h-1.5 w-1/2 rounded-full transition-colors duration-base ease-enter"
                  style={{ backgroundColor: admin.line }}
                />
              </div>
            </div>
          </div>
          <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-portal-ink-soft">
            <span className="font-medium text-portal-ink">Admin</span>
            <span className="font-mono">canvas / surface / accent</span>
            <span>画布、卡片、功能主色</span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
