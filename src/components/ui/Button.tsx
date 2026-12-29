import type { ComponentProps } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export interface ButtonProps extends ComponentProps<'button'>, ButtonStyleOptions {
  /** 加载中：保持宽度不变，图标换成 spinner 并禁用点击 */
  loading?: boolean
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'bg-subtle text-ink hover:bg-selected',
  outline: 'border-line-strong bg-field text-ink hover:bg-selected',
  ghost: 'text-ink hover:bg-selected',
  danger: 'bg-danger text-on-danger hover:bg-danger-hover',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-xs',
  md: 'h-9 gap-2 px-4 text-sm',
  lg: 'h-10 gap-2 px-5 text-sm',
  icon: 'size-8 shrink-0 p-0 text-sm',
}

/** 按钮外观的唯一来源：Button 与 DropdownMenuTrigger 等触发器共用，改规格只改这里 */
export function buttonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    'inline-flex cursor-pointer items-center justify-center rounded-md border border-transparent font-medium whitespace-nowrap transition duration-fast ease-enter active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
}

/** 无第三方依赖的基础按钮；颜色全部来自语义令牌，变体与规格见 docs/reference/design-system.md §6 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClassName({ variant, size, className })}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  )
}
