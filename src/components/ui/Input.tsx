import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { fieldClassName, isFieldInvalid, resolveFieldAriaInvalid } from './fieldStyles'

export interface InputProps extends ComponentProps<'input'> {
  /** 校验失败：danger 边框 + danger-soft 聚焦光圈；同时写入 aria-invalid */
  invalid?: boolean
}

/** 单行输入框：高 36px，外观与校验态共用 fieldStyles */
export function Input({
  invalid,
  className,
  type = 'text',
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const isInvalid = isFieldInvalid(invalid, ariaInvalid)

  return (
    <input
      type={type}
      aria-invalid={resolveFieldAriaInvalid(invalid, ariaInvalid)}
      className={fieldClassName({ invalid: isInvalid, className: cn('h-9 px-3', className) })}
      {...props}
    />
  )
}
