import type { ComponentProps } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fieldClassName, isFieldInvalid, resolveFieldAriaInvalid } from './fieldStyles'

export interface SelectProps extends Omit<ComponentProps<'select'>, 'size' | 'className'> {
  /** 校验失败：danger 边框 + danger-soft 聚焦光圈；同时写入 aria-invalid */
  invalid?: boolean
  /** 作用在外层定位容器上，用于控制宽度；原生 select 始终占满容器 */
  className?: string
}

/** 原生下拉选择：外观共用 fieldStyles，右侧箭头由 lucide 图标覆盖，保留系统级选项交互 */
export function Select({
  invalid,
  className,
  children,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const isInvalid = isFieldInvalid(invalid, ariaInvalid)

  return (
    <div className={cn('relative', className)}>
      <select
        aria-invalid={resolveFieldAriaInvalid(invalid, ariaInvalid)}
        className={fieldClassName({
          invalid: isInvalid,
          className: 'peer h-9 appearance-none py-0 pr-9 pl-3',
        })}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-muted peer-disabled:opacity-50"
      />
    </div>
  )
}
