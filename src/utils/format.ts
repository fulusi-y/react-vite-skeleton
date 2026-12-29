const numberFormatter = new Intl.NumberFormat('zh-CN')
const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** 千分位数字：1024 → 1,024 */
export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

/** 默认格式化为 YYYY/MM/DD */
export function formatDate(value: Date | string | number): string {
  return dateFormatter.format(new Date(value))
}
