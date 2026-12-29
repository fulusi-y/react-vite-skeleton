import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from 'react'
import { Check, Copy, RotateCcw, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/Button'

function describeError(error: unknown) {
  if (error instanceof Error) {
    return { message: error.message || error.name, stack: error.stack ?? '' }
  }
  return { message: String(error || '未知渲染异常'), stack: '' }
}

function buildDiagnostics(error: unknown) {
  const { message, stack } = describeError(error)
  return [
    '页面异常诊断',
    `时间: ${new Date().toISOString()}`,
    `地址: ${window.location.href}`,
    `错误: ${message}`,
    stack ? `\n堆栈:\n${stack.slice(0, 1600)}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export interface ErrorFallbackProps {
  error: unknown
  title?: string
  description?: string
  onRetry?: () => void
  retryLabel?: string
}

/**
 * 错误恢复界面：根级 ErrorBoundary 与路由 errorElement 共用。
 * 颜色只用语义令牌；一屏只保留重试一个实心主按钮，复制诊断走描边次按钮。
 */
export function ErrorFallback({
  error,
  title = '页面遇到异常',
  description = '渲染过程中发生未预期的错误，已阻止继续扩散。可以先重试；若反复出现，复制诊断信息用于排查。',
  onRetry,
  retryLabel = '重试',
}: ErrorFallbackProps) {
  const { message, stack } = describeError(error)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildDiagnostics(error))
      setCopied(true)
    } catch {
      // 剪贴板不可用（如非安全上下文）时不打断恢复流程
    }
  }

  return (
    <div
      role="alert"
      className="flex min-h-dvh w-full items-center justify-center bg-canvas px-6 py-12 text-ink"
    >
      <div className="w-full max-w-md rounded-xl border border-line bg-surface p-6 shadow-card dark:shadow-top">
        <div className="flex items-start gap-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger">
            <TriangleAlert aria-hidden className="size-5" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-lg font-semibold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm leading-6 text-ink-muted">{description}</p>
          </div>
        </div>

        <pre className="mt-5 max-h-32 overflow-auto rounded-lg border border-line bg-well px-3 py-2.5 font-mono text-xs leading-5 break-words whitespace-pre-wrap text-ink-muted">
          {message}
        </pre>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {onRetry && (
            <Button onClick={onRetry}>
              <RotateCcw aria-hidden className="size-4" />
              {retryLabel}
            </Button>
          )}
          <Button variant="outline" onClick={handleCopy} aria-live="polite">
            {copied ? (
              <Check aria-hidden className="size-4 text-success" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
            {copied ? '已复制诊断' : '复制诊断信息'}
          </Button>
        </div>

        {stack ? (
          <details className="mt-4 text-xs text-ink-muted">
            <summary className="cursor-pointer select-none hover:text-ink">堆栈摘要</summary>
            <pre className="mt-2 max-h-40 overflow-auto rounded-md border border-line bg-well p-2.5 font-mono text-xs leading-5 break-words whitespace-pre-wrap text-ink-muted">
              {stack.slice(0, 1200)}
            </pre>
          </details>
        ) : null}
      </div>
    </div>
  )
}

export interface ErrorBoundaryProps {
  children: ReactNode
  /** 出现在标题与控制台日志里的作用域名称 */
  scopeLabel?: string
  onReset?: () => void
}

interface ErrorBoundaryState {
  hasError: boolean
  error: unknown
}

/** 渲染异常兜底：类组件捕获子树错误，展示可重试、可复制诊断的恢复界面 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error(`[ErrorBoundary:${this.props.scopeLabel ?? 'App'}]`, error, info.componentStack)
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null })
    this.props.onReset?.()
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <ErrorFallback
        error={this.state.error}
        title={this.props.scopeLabel ? `${this.props.scopeLabel}遇到异常` : '页面遇到异常'}
        onRetry={this.handleRetry}
        retryLabel="重试渲染"
      />
    )
  }
}
