import { cn } from '@/lib/cn'

/** 表单控件共享外观：边框、悬停、聚焦光圈；校验失败态在 fieldClassName 里覆盖 */
export const fieldBaseClassName = cn(
  // 16px：防止 iOS / iPadOS Safari 聚焦输入框时自动放大页面（Hard Floor）
  'w-full rounded-md border border-line-strong bg-field text-base text-ink transition duration-fast',
  'placeholder:text-ink-muted',
  // 悬停只在未聚焦时生效：hover 规则特异性更高且生成更晚，不排除 focus 会压过聚焦描边
  'enabled:hover:not-focus:border-ink-muted',
  'focus:border-focus focus:outline-none focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--focus)_20%,transparent)]',
  'disabled:cursor-not-allowed disabled:opacity-50',
)

export interface FieldStyleOptions {
  invalid?: boolean
  className?: string
}

/** 输入类控件统一组装类名：invalid 时边框与光圈切到 danger / danger-soft */
export function fieldClassName({ invalid = false, className }: FieldStyleOptions = {}) {
  return cn(
    fieldBaseClassName,
    invalid && [
      'border-danger',
      'enabled:hover:not-focus:border-danger',
      'focus:border-danger',
      'focus:shadow-[0_0_0_3px_color-mix(in_oklch,var(--danger)_var(--soft-mix),transparent)]',
    ],
    className,
  )
}

type AriaInvalid = boolean | 'false' | 'true' | 'grammar' | 'spelling' | undefined

/** 显式 invalid 或透传的 aria-invalid 任一为真即进入校验失败态 */
export function isFieldInvalid(invalid: boolean | undefined, ariaInvalid: AriaInvalid) {
  return (
    invalid === true ||
    (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false')
  )
}

/** 输出给 DOM 的 aria-invalid：保留 grammar / spelling 语义，显式 invalid 优先于 false */
export function resolveFieldAriaInvalid(invalid: boolean | undefined, ariaInvalid: AriaInvalid) {
  if (ariaInvalid === 'grammar' || ariaInvalid === 'spelling') return ariaInvalid
  return invalid || ariaInvalid || undefined
}
