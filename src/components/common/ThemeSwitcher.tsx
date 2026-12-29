import { Check, Monitor, Moon, Palette, Sun, type LucideIcon } from 'lucide-react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { MODES, MOTION_OPTIONS, THEMES } from '@/constants/theme'
import { useMotion } from '@/hooks/useMotion'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import type { SurfaceId, ThemeMode } from '@/types/theme'

const MOTION_ITEMS = MOTION_OPTIONS.map((item) => ({ id: item.value, label: item.label }))

const MODE_ICONS: Record<ThemeMode, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const MODE_OPTIONS = MODES.map((item) => {
  const Icon = MODE_ICONS[item.value]
  return {
    id: item.value,
    label: item.label,
    // sm 以下只留文字，保证 320px 下三段等分不溢出
    icon: (
      <span className="hidden sm:inline-flex">
        <Icon aria-hidden className="size-4" />
      </span>
    ),
  }
})

/**
 * 通用主题切换器：主题（色温 / 主色）与明暗（亮度方向）两个独立维度。
 * surface 决定缩略预览取哪套表面色板：Portal 与 Admin 的令牌取值不同，同一主题在两边不是同一张色卡。
 */
export function ThemeSwitcher({ surface, className }: { surface: SurfaceId; className?: string }) {
  const { theme, mode, resolvedMode, setTheme, setMode } = useTheme()
  const { motion, setMotion } = useMotion()

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <fieldset>
        <legend className="flex items-center gap-2 text-sm font-medium text-ink">
          <Palette aria-hidden className="size-4 text-ink-muted" />
          主题
          <span className="font-normal text-ink-muted">（中性色温与主色）</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {THEMES.map((item) => {
            const active = theme === item.id
            /* 预览色板来自 constants/theme.ts，与 portal.css / admin.css / docs/reference/themes.md 同源；按表面与当前实际明暗取色 */
            const palette = item.preview[surface][resolvedMode]
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(item.id)}
                className={cn(
                  'flex flex-col rounded-lg border p-2 text-left transition-colors duration-fast',
                  active
                    ? 'border-line-strong bg-selected'
                    : 'border-line bg-field hover:bg-subtle',
                )}
              >
                <span
                  aria-hidden
                  className="relative block h-16 w-full overflow-hidden rounded-md border"
                  style={{ backgroundColor: palette.canvas, borderColor: palette.line }}
                >
                  <span
                    className="absolute inset-y-0 left-0 flex w-5 flex-col items-center gap-1.5 border-r py-2"
                    style={{ backgroundColor: palette.inset, borderColor: palette.line }}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: palette.accent }}
                    />
                    <span
                      className="h-0.5 w-2.5 rounded-full"
                      style={{ backgroundColor: palette.line }}
                    />
                    <span
                      className="h-0.5 w-2.5 rounded-full"
                      style={{ backgroundColor: palette.line }}
                    />
                  </span>
                  <span className="absolute inset-y-0 right-0 left-5 flex flex-col gap-1.5 p-2">
                    <span className="flex items-center gap-1">
                      <span
                        className="h-1.5 w-8 rounded-full"
                        style={{ backgroundColor: palette.accent }}
                      />
                      <span
                        className="h-1 w-4 rounded-full"
                        style={{ backgroundColor: palette.line }}
                      />
                    </span>
                    <span className="flex min-h-0 flex-1 gap-1.5">
                      <span
                        className="flex flex-1 flex-col justify-center gap-1 rounded-sm border px-1.5"
                        style={{ backgroundColor: palette.surface, borderColor: palette.line }}
                      >
                        <span
                          className="h-1 w-4/5 rounded-full"
                          style={{ backgroundColor: palette.line }}
                        />
                        <span
                          className="h-1 w-1/2 rounded-full"
                          style={{ backgroundColor: palette.line }}
                        />
                      </span>
                      <span
                        className="flex flex-1 flex-col justify-end rounded-sm border p-1.5"
                        style={{ backgroundColor: palette.surface, borderColor: palette.line }}
                      >
                        <span
                          className="h-1.5 w-full rounded-full"
                          style={{ backgroundColor: palette.accent }}
                        />
                      </span>
                    </span>
                  </span>
                </span>

                <span className="mt-2 flex items-center justify-between gap-2 px-0.5">
                  <span className="flex min-w-0 items-center gap-1.5">
                    {/* 主色点取当前表面的预览色板（内容色），与 portal.css / admin.css 同源 */}
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 rounded-full ring-1 ring-line"
                      style={{ backgroundColor: palette.accent }}
                    />
                    <span className={cn('truncate text-sm text-ink', active && 'font-medium')}>
                      {item.label}
                    </span>
                  </span>
                  {active && <Check aria-hidden className="size-4 shrink-0 text-accent-text" />}
                </span>
                <span className="mt-0.5 block px-0.5 text-xs text-ink-muted">{item.hint}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-ink">明暗</legend>
        <SegmentedControl
          ariaLabel="明暗模式"
          options={MODE_OPTIONS}
          value={mode}
          onChange={setMode}
          className="mt-3 w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-3"
        />
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-ink">动效</legend>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
          减弱后保留全部内容与状态切换，只去掉位移、滚动揭示与长过渡。
        </p>
        <SegmentedControl
          ariaLabel="动效偏好"
          options={MOTION_ITEMS}
          value={motion}
          onChange={setMotion}
          className="mt-3 w-full sm:w-auto"
          optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-4"
        />
      </fieldset>
    </div>
  )
}
