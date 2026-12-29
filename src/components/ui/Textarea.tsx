import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { fieldClassName, isFieldInvalid, resolveFieldAriaInvalid } from './fieldStyles'

export interface TextareaProps extends ComponentProps<'textarea'> {
  /** 校验失败：danger 边框 + danger-soft 聚焦光圈；同时写入 aria-invalid */
  invalid?: boolean
}

/** 多行输入框：最小高度 80px，可纵向拉伸，外观与校验态共用 fieldStyles */
export function Textarea({
  invalid,
  className,
  rows = 3,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  const isInvalid = isFieldInvalid(invalid, ariaInvalid)

  return (
    <textarea
      rows={rows}
      aria-invalid={resolveFieldAriaInvalid(invalid, ariaInvalid)}
      className={fieldClassName({
        invalid: isInvalid,
        className: cn('min-h-20 resize-y px-3 py-2 leading-6', className),
      })}
      {...props}
    />
  )
}
