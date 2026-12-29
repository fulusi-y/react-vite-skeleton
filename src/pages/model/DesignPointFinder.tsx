import { useRef, useState, type KeyboardEvent } from 'react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/cn'
import {
  CARDS,
  CARD_DIMENSIONS,
  CONTENT_KINDS,
  MOTIFS,
  TASK_SURFACES,
  TOTAL_CARDS,
  TOTAL_MOTIFS,
  type TaskSurfaceId,
} from './designPointIndex'

const SURFACE_OPTIONS = TASK_SURFACES.map((surface) => ({ id: surface.id, label: surface.label }))

/**
 * 设计点检索器：先选任务类型（Surface），再选内容类型（Content Kind），
 * 得到「平庸默认 → 合理形态 → 机制配料 → 可借的卡与母题 → 落到哪些角色」，
 * 最后合成一行 Region Inventory 记录。检索是查表，不是翻 187 张卡。
 */
export function DesignPointFinder() {
  const [surfaceId, setSurfaceId] = useState<TaskSurfaceId>('persuade')
  const [kindId, setKindId] = useState(CONTENT_KINDS[0].id)
  const kindRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const surface = TASK_SURFACES.find((item) => item.id === surfaceId) ?? TASK_SURFACES[0]
  const kind = CONTENT_KINDS.find((item) => item.id === kindId) ?? CONTENT_KINDS[0]
  const shape = kind.shapes[surfaceId] ?? surface.fallbackShape
  const cards = kind.cards.map((slug) => CARDS[slug]).filter((card) => Boolean(card))
  const motifs = kind.motifs.map((id) => MOTIFS[id]).filter((motif) => Boolean(motif))

  const handleKindKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = CONTENT_KINDS.findIndex((item) => item.id === kindId)
    let next = current
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (current + 1) % CONTENT_KINDS.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (current - 1 + CONTENT_KINDS.length) % CONTENT_KINDS.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = CONTENT_KINDS.length - 1
    } else {
      return
    }
    event.preventDefault()
    const target = CONTENT_KINDS[next]
    setKindId(target.id)
    kindRefs.current[target.id]?.focus()
  }

  return (
    <div className="min-w-0">
      <p className="font-mono text-xs leading-5 text-portal-ink-soft">
        检索索引：{TOTAL_MOTIFS} 条母题 · {TOTAL_CARDS} 张卡（
        {CARD_DIMENSIONS.map((item) => item.count).join(' / ')}）· {CONTENT_KINDS.length} 类内容类型
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <p className="font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
            第 1 步 · 任务类型（Surface）
          </p>
          <SegmentedControl<TaskSurfaceId>
            options={SURFACE_OPTIONS}
            value={surfaceId}
            onChange={setSurfaceId}
            ariaLabel="任务类型 Surface"
            className="mt-3 flex w-full sm:w-auto"
            optionClassName="flex-1 basis-0 px-2 sm:flex-none sm:px-3"
          />
          <p className="mt-2 text-xs leading-5 text-portal-ink-soft">
            skill 的 Surface 指区域的任务类型，不是令牌作用域；令牌轴见「四条轴」的{' '}
            <code className="font-mono text-portal-ink">language</code>。
          </p>

          <dl className="mt-4 grid gap-x-4 gap-y-3 rounded-xl border border-portal-rule bg-portal-card p-4 text-xs leading-5 shadow-portal-card dark:shadow-portal-top sm:grid-cols-2">
            <div>
              <dt className="font-mono text-portal-ink-soft">密度</dt>
              <dd className="mt-0.5 text-portal-ink">{surface.density}</dd>
            </div>
            <div>
              <dt className="font-mono text-portal-ink-soft">动效预算</dt>
              <dd className="mt-0.5 text-portal-ink">{surface.motion}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-portal-ink-soft">表达 / 形态自由度</dt>
              <dd className="mt-0.5 text-portal-ink">{surface.freedom}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-portal-ink-soft">平铺（plain-by-intent）</dt>
              <dd className="mt-0.5 text-portal-ink">{surface.flat}</dd>
            </div>
          </dl>

          <p className="mt-6 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
            第 2 步 · 内容类型（{CONTENT_KINDS.length}）
          </p>
          <div
            role="radiogroup"
            aria-label="内容类型"
            className="mt-3 grid gap-2 sm:grid-cols-2"
            onKeyDown={handleKindKeyDown}
          >
            {CONTENT_KINDS.map((item) => {
              const active = item.id === kindId
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    kindRefs.current[item.id] = node
                  }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setKindId(item.id)}
                  className={cn(
                    'rounded-lg border px-3 py-2 text-left text-sm leading-5 transition-colors duration-fast ease-enter',
                    active
                      ? 'border-portal-brand-ink bg-portal-wash font-medium text-portal-ink'
                      : 'border-portal-rule bg-portal-card text-portal-ink-soft hover:border-portal-rule-strong hover:bg-portal-inset hover:text-portal-ink',
                  )}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-7">
            <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
              检索结果 · {surface.name} · {surface.label}
            </p>
            <h3 className="mt-3 font-editorial text-2xl text-portal-ink sm:text-3xl">{kind.name}</h3>

            <dl className="mt-5 divide-y divide-portal-rule border-y border-portal-rule">
              <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">
                  用户任务
                </dt>
                <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">{kind.tasks}</dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">
                  平庸默认
                </dt>
                <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">
                  <span className="mr-2 font-mono text-xs text-portal-highlight">避免</span>
                  {kind.defaults}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                <dt className="font-mono text-xs leading-6 text-portal-ink-soft sm:col-span-3">
                  合理形态
                </dt>
                <dd className="text-sm leading-6 text-portal-ink sm:col-span-9">{shape}</dd>
              </div>
            </dl>

            <p className="mt-5 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">机制配料</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {kind.mechanism.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-portal-rule bg-portal-inset px-2 py-1 font-mono text-xs leading-none text-portal-ink"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-5 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
              检索到的设计点
            </p>
            {cards.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {cards.map((card) => (
                  <li
                    key={card.slug}
                    className="rounded-lg border border-portal-rule bg-portal-inset px-3 py-2"
                  >
                    <p className="break-words font-mono text-xs leading-5 text-portal-ink">
                      {card.slug}
                      {card.featured ? (
                        <span className="ml-2 text-portal-highlight" title="精选高复用卡">
                          ★
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-portal-ink">{card.title}</p>
                    <p className="mt-0.5 text-xs leading-5 text-portal-ink-soft">
                      {card.role} · 借 {card.borrow}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-lg border border-portal-rule bg-portal-inset px-3 py-2 text-sm leading-6 text-portal-ink">
                无整卡：按无卡兜底协议合成——内容任务 → 结构锚点 → 交互模型 → 可验证信息 → 母题 01–30 工艺校验 → 写清「不做什么」，并把新类型补回路由表。
              </p>
            )}

            <p className="mt-5 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">母题</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {motifs.map((motif) => (
                <li
                  key={motif.id}
                  className="rounded-sm border border-portal-rule bg-portal-inset px-2 py-1 text-xs leading-5 text-portal-ink"
                >
                  <span className="mr-1.5 font-mono text-portal-highlight">{motif.id}</span>
                  {motif.name}
                </li>
              ))}
            </ul>

            <p className="mt-5 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
              落到角色（决策链第 5–8 层）
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {kind.roles.map((role) => (
                <li
                  key={role}
                  className="rounded-sm border border-portal-rule bg-portal-inset px-2 py-1 font-mono text-xs leading-none whitespace-nowrap text-portal-ink"
                >
                  {role}
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
              Region Inventory 行（可直接落进清单）
            </p>
            <p className="mt-2 break-words rounded-lg border border-portal-rule bg-portal-inset px-3 py-2 font-mono text-xs leading-6 text-portal-ink">
              {`区域 | ${surface.name} | ${kind.name} | ${kind.tasks} | ${kind.defaults} → ${
                kind.cards[0] ?? '无卡兜底'
              } | 母题 ${kind.motifs.join(' / ')}`}
            </p>
          </div>

          <p className="mt-4 text-xs leading-5 text-portal-ink-soft">
            检索顺序是「内容类型 → 形态建议 → 按需借卡」，不是从 {TOTAL_CARDS}{' '}
            张卡里反推页面：先有任务与内容，才有形态，最后才选卡。
          </p>
        </div>
      </div>
    </div>
  )
}
