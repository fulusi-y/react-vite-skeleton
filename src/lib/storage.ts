/** 安全的 localStorage 读写封装：隐私模式或禁用存储时静默失败，由调用方回退默认值。 */
export function readStorage(key: string): string | null {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(key, value)
  } catch {
    /* 写入失败时保留内存状态 */
  }
}
