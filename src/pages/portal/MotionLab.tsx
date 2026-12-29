import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { buttonClassName } from '@/components/ui/Button'
import { useFlip } from '@/hooks/useFlip'
import { useMotion } from '@/hooks/useMotion'

const BEATS = [
  { id: 'feedback', index: '01', title: '反馈', detail: '按下、悬停、聚焦在 100ms 内给出回应' },
  { id: 'continuity', index: '02', title: '连续', detail: '路由、视图、浮层与列表都不硬切' },
  { id: 'choreography', index: '03', title: '编排', detail: '每屏最多一个编排时刻，其余保持克制' },
  { id: 'restraint', index: '04', title: '克制', detail: '只动 opacity 与 transform，减弱动效落到终态' },
] as const

/**
 * 连续性演示：同一组卡片按步轮换位置，位置变化由 useFlip 做 FLIP 平移衔接。
 * 减弱动效时直接换位，不做平移动画。
 */
export function MotionLab() {
  const { reduced } = useMotion()
  const [step, setStep] = useState(0)
  const gridRef = useFlip<HTMLDivElement>([step, reduced], reduced)
  const order = BEATS.map((_, index) => BEATS[(index + step) % BEATS.length])

  return (
    <div className="min-w-0 rounded-xl border border-portal-rule bg-portal-inset p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">连续性演示</p>
          <p className="mt-2 text-sm leading-6 text-portal-ink-soft">
            换一个顺序：卡片不会瞬移，而是从旧位置平移到位。
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStep((previous) => (previous + 1) % BEATS.length)}
          className={buttonClassName({ variant: 'outline', size: 'sm', className: 'shrink-0' })}
        >
          <Shuffle aria-hidden className="size-4" />
          换一个顺序
        </button>
      </div>

      <div ref={gridRef} className="mt-5 grid grid-cols-2 gap-3">
        {order.map((beat) => (
          <article
            key={beat.id}
            data-flip-id={beat.id}
            className="min-w-0 rounded-lg border border-portal-rule bg-portal-card p-4 shadow-portal-card dark:shadow-portal-top"
          >
            <span aria-hidden className="font-editorial text-3xl leading-none text-portal-highlight">
              {beat.index}
            </span>
            <h3 className="mt-2 font-editorial text-xl text-portal-ink">{beat.title}</h3>
            <p className="mt-1.5 text-xs leading-5 text-portal-ink-soft">{beat.detail}</p>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs leading-5 text-portal-ink-soft">
        时长与缓动来自当前表面的动效令牌；「主题 → 动效」切到减弱后，重排直接落到新位置。
      </p>
    </div>
  )
}
