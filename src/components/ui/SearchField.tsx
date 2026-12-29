import { useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Input } from './Input'

export interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  /** 有值时点击清除按钮触发；不传则只清空 value */
  onClear?: () => void
  placeholder?: string
  /** 无障碍名称，写到 input 的 aria-label 上 */
  ariaLabel: string
  /** 控制外层宽度，例如 w-full sm:w-64 */
  className?: string
}

/**
 * 受控搜索框：基于 Input，左侧 Search 图标，有值时右侧出现清除按钮（清除后焦点回到输入框）。
 * 使用 type="search" 保留语义，同时隐藏浏览器自带的清除叉，避免出现两个按钮。
 */
export function SearchField({
  value,
  onChange,
  onClear,
  placeholder = '搜索…',
  ariaLabel,
  className,
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className={cn('relative', className)}>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
      />
      <Input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="pr-9 pl-9 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChange('')
            onClear?.()
            inputRef.current?.focus()
          }}
          aria-label="清除搜索"
          className="absolute top-1/2 right-1.5 grid size-7 -translate-y-1/2 place-items-center rounded-md text-ink-muted transition-colors duration-fast hover:bg-selected hover:text-ink"
        >
          <X aria-hidden className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}
