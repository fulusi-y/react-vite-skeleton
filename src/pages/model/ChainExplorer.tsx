import { useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/cn'
import { CHAIN_LAYERS, SCOPE_LABEL } from './modelContent'

/**
 * 决策链检视器：左侧八层按设计师的提问顺序排列，右侧显示当前层的决定与边界。
 * 用 tablist 语义，↑ ↓ / Home / End 切换并聚焦；与 Portal 的规范检视台同一套交互。
 */
export function ChainExplorer() {
  const [selectedId, setSelectedId] = useState(CHAIN_LAYERS[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const selected = CHAIN_LAYERS.find((layer) => layer.id === selectedId) ?? CHAIN_LAYERS[0]

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = CHAIN_LAYERS.findIndex((layer) => layer.id === selectedId)
    let next = current
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (current + 1) % CHAIN_LAYERS.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (current - 1 + CHAIN_LAYERS.length) % CHAIN_LAYERS.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = CHAIN_LAYERS.length - 1
    } else {
      return
    }
    event.preventDefault()
    const target = CHAIN_LAYERS[next]
    setSelectedId(target.id)
    tabRefs.current[target.id]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="min-w-0 lg:col-span-5">
        <div
          role="tablist"
          aria-label="决策链八层"
          aria-orientation="vertical"
          className="flex flex-col gap-2"
          onKeyDown={handleKeyDown}
        >
          {CHAIN_LAYERS.map((layer) => {
            const active = layer.id === selectedId
            return (
              <button
                key={layer.id}
                ref={(node) => {
                  tabRefs.current[layer.id] = node
                }}
                type="button"
                role="tab"
                id={`chain-layer-${layer.id}`}
                aria-selected={active}
                aria-controls="chain-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedId(layer.id)}
                className={cn(
                  'w-full rounded-lg border px-4 py-3 text-left transition-colors duration-fast ease-enter',
                  active
                    ? 'border-portal-brand-ink bg-portal-card shadow-portal-card dark:shadow-portal-top'
                    : 'border-portal-rule bg-portal-inset hover:border-portal-rule-strong hover:bg-portal-wash',
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-portal-highlight">{layer.index}</span>
                    <span className="font-editorial text-xl text-portal-ink">{layer.name}</span>
                  </span>
                  <span
                    className={cn(
                      'shrink-0 font-mono text-xs',
                      layer.scope === 'global' ? 'text-portal-brand-ink' : 'text-portal-ink-soft',
                    )}
                  >
                    {SCOPE_LABEL[layer.scope]}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-6 text-portal-ink-soft">
                  {layer.question}
                </span>
              </button>
            )
          })}
        </div>
        <p className="mt-5 text-xs leading-5 text-portal-ink-soft">
          点选或按 ↑ ↓ 切换层级。前三层与区域是全局绑定，定了就不用重做决定；页面里真正要做的是后四层。
        </p>
      </div>

      <div
        role="tabpanel"
        id="chain-panel"
        aria-labelledby={`chain-layer-${selected.id}`}
        className="min-w-0 lg:col-span-7"
      >
        <div className="rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-7">
          <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
            第 {selected.index} 层 · {SCOPE_LABEL[selected.scope]}
          </p>
          <h3 className="mt-3 font-editorial text-2xl text-portal-ink sm:text-3xl">
            {selected.name}
          </h3>
          <p className="mt-3 max-w-xl text-base leading-7 text-portal-ink-soft">
            {selected.question}
          </p>

          <dl className="mt-6 divide-y divide-portal-rule border-y border-portal-rule">
            <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">谁定</dt>
              <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">{selected.decidedBy}</dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">
                决定什么
              </dt>
              <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">{selected.decides}</dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">例子</dt>
              <dd className="font-mono text-xs leading-6 text-portal-ink sm:col-span-9">
                {selected.example}
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">
                能否往下覆盖
              </dt>
              <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">{selected.override}</dd>
            </div>
          </dl>

          <p className="mt-5 text-xs leading-5 text-portal-ink-soft">
            一条硬规则：<span className="text-portal-ink">下层不能替上层做决定。</span>
            把悬停写成某个位置色，就是让第 7 层的决定跑到了第 5 层，对比度会随位置漂移，只能靠补丁规则兜底。
          </p>
        </div>
      </div>
    </div>
  )
}
