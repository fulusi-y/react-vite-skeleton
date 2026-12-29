import { useEffect } from 'react'

export interface DocumentMeta {
  title: string
  description: string
  /** 爬虫策略；不传则保持现有值 */
  robots?: string
}

function ensureMeta(name: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.name = name
    document.head.appendChild(element)
  }
  return element
}

/**
 * 每个页面声明自己的标题 / 描述 / 爬虫策略。
 * 静态首包元信息在 index.html；SPA 无 SSR 的限制见 docs/reference/architecture.md。
 */
export function useDocumentMeta({ title, description, robots }: DocumentMeta) {
  useEffect(() => {
    document.title = title
    ensureMeta('description').content = description
    if (robots) ensureMeta('robots').content = robots
  }, [title, description, robots])
}
