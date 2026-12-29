import type { ReactNode } from 'react'
import { MotionProvider } from './MotionProvider'
import { ThemeProvider } from './ThemeProvider'

/** 全局 Provider 组装处；新增 Provider 挂这里，不写业务逻辑 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <MotionProvider>{children}</MotionProvider>
    </ThemeProvider>
  )
}
