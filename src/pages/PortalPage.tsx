import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { BrandMark } from '@/components/common/BrandMark'
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher'
import { Accordion } from '@/components/ui/Accordion'
import { buttonClassName } from '@/components/ui/Button'
import { SITE } from '@/constants/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { MotionLab } from './portal/MotionLab'
import { FAQ_ITEMS, PORTAL_SECTIONS } from './portal/portalContent'
import { SectionNav } from './portal/SectionNav'
import { SurfaceComparator } from './portal/SurfaceComparator'
import { SystemInspector } from './portal/SystemInspector'
import { TokenSpecimen } from './portal/TokenSpecimen'

const SECTION_IDS = PORTAL_SECTIONS.map((section) => section.id)

const TECH_FACTS = ['React 19', 'Vite 8', 'Tailwind CSS v4', 'react-router 8', '0 第三方 UI 组件库']

const PARADIGMS = [
  {
    index: '01',
    id: 'admin',
    eyebrow: 'Operate · 管理端',
    title: 'Admin 管理端',
    current: false,
    summary:
      '独立的工作台令牌层：canvas / surface / sidebar / well 的冷灰台阶、6px 圆角与 120–320ms 快反馈，服务高频操作。',
    points: [
      '固定侧栏与吸顶顶栏围出高密度工作台，状态概览、最近项目与活动记录同屏完成。',
      '新建、编辑、归档与删除都在同一工作台完成，详情与列表共享元素，删除后 8 秒内可撤销。',
      '主色只给主操作与焦点，图表色、状态浅底与控件边界各司其职。',
    ],
    link: '/admin',
    linkLabel: '进入管理端',
  },
  {
    index: '02',
    id: 'portal',
    eyebrow: 'Persuade · 门户',
    title: 'Portal 门户',
    current: true,
    summary:
      '另一套编辑式令牌层：paper / card / inset 的纸面色、品牌色与高亮色、编辑体大标题、16 / 24px 圆角与 640ms 揭示节奏。',
    points: [
      'H1 是唯一第一眼焦点，衬线大标题与充足留白先解释这套系统是什么。',
      '首屏分段揭示、滚动驱动的分区入场与 640ms 编辑式揭示，节奏与管理端明确分叉。',
      '同一套主题 id 在两边各表其意：门户取纸面与品牌，管理端取工作台台阶。',
    ],
  },
] as const

const MOTION_GRAMMAR = [
  {
    index: '01',
    term: '反馈',
    detail:
      '按下、悬停、聚焦在 100ms 内给出回应：按钮缩放到 0.98，焦点环立即可见，不等动画结束。',
  },
  {
    index: '02',
    term: '连续',
    detail:
      '页面、视图、浮层、列表与主题切换都不硬切：路由交叉淡化，弹窗与菜单有退场，列表增删用 FLIP 平移，展开用行高过渡。',
  },
  {
    index: '03',
    term: '编排',
    detail:
      '每屏最多一个编排时刻：首屏分段揭示、滚动驱动的分区入场、门户的 640ms 编辑式揭示；其余动效保持克制。',
  },
] as const

/**
 * Portal 门户（Persuade）：编辑式标本页，挂在 Portal 专属令牌层（data-surface="portal"）。
 * 第一眼焦点是 H1；实心主 CTA 只出现在首屏 hero 与收尾带（不同屏），页头与页脚用文字入口。
 * 滚动叙事：顶栏阅读进度 + 分区侦测，首屏分段揭示，各分区随滚动进入视口时揭示。
 */
export function PortalPage() {
  useDocumentMeta({
    title: `${SITE.name}：前端骨架与两种设计语言`,
    description: SITE.description,
    robots: 'index, follow',
  })

  const activeSection = useScrollSpy(SECTION_IDS)

  return (
    <div data-surface="portal" className="min-h-dvh bg-portal-paper text-portal-ink">
      <header className="sticky top-0 z-20 border-b border-portal-rule bg-portal-paper">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="min-w-0 rounded-sm">
            <BrandMark />
          </Link>

          <SectionNav sections={PORTAL_SECTIONS} activeId={activeSection} />

          <Link
            to="/admin"
            viewTransition
            className="group inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-portal-brand-ink underline-offset-4 hover:underline"
          >
            进入管理端
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
        {/* 阅读进度：scroll() 时间线驱动 scaleX，不监听 scroll 事件；减弱动效时隐藏 */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
          <div className="scroll-progress h-full w-full bg-portal-brand" />
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="scroll-mt-16 outline-none">
        <section className="portal-halo" aria-labelledby="hero-title">
          <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <p className="animate-reveal stagger-1 font-mono text-portal-eyebrow text-portal-highlight uppercase">
                  Skeleton · 前端骨架与两种设计语言
                </p>
                <h1
                  id="hero-title"
                  className="mt-6 animate-reveal-clip stagger-2 font-editorial text-portal-display text-balance text-portal-ink"
                >
                  一套地基，
                  <em className="inline-block text-portal-brand-ink italic">两种设计语言。</em>
                </h1>
                <p className="mt-6 max-w-xl animate-reveal stagger-3 text-portal-lead text-portal-ink-soft">
                  Portal 门户与 Admin 管理端不再共用一套语义令牌：门户有纸面、品牌色与编辑体标题，管理端有紧凑的工作台色阶；两者只共享字体原语、无障碍行为与自建组件的交互内核。
                </p>

                <ul
                  aria-label="技术栈事实"
                  className="mt-8 flex animate-reveal stagger-4 flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-portal-rule pt-5 font-mono text-xs text-portal-ink-soft"
                >
                  {TECH_FACTS.map((fact, index) => (
                    <li key={fact} className="flex items-center gap-2">
                      {index > 0 ? <span aria-hidden>/</span> : null}
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex animate-reveal stagger-5 flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    to="/admin"
                    viewTransition
                    className={buttonClassName({
                      size: 'lg',
                      className: 'h-12 rounded-xl px-7 text-base',
                    })}
                  >
                    进入管理端
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                  <a
                    href="#surfaces"
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-portal-ink underline decoration-portal-rule-strong decoration-1 underline-offset-4 transition-colors duration-fast hover:decoration-portal-brand-ink"
                  >
                    查看两种设计语言
                    <ArrowDown aria-hidden className="size-4" />
                  </a>
                  <Link
                    to="/model"
                    viewTransition
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-portal-brand-ink underline decoration-portal-rule-strong decoration-1 underline-offset-4 transition-colors duration-fast hover:decoration-portal-brand-ink"
                  >
                    查看设计模型
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="min-w-0 animate-reveal stagger-6 lg:col-span-5">
                <TokenSpecimen />
              </div>
            </div>
          </div>
        </section>

        <section
          id="surfaces"
          aria-labelledby="surfaces-title"
          className="scroll-mt-20 border-t border-portal-rule py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                  01 — 页面范式
                </p>
                <h2
                  id="surfaces-title"
                  className="mt-4 font-editorial text-portal-title text-balance text-portal-ink"
                >
                  同一套地基，两种设计语言。
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-portal-ink-soft lg:col-span-6">
                两个页面从 foundation.css 读取同一组字体原语与无障碍行为，但语义颜色、标题字体、圆角、阴影与动效预算各归其主：Portal
                负责解释与说服，Admin 服务高频操作。
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PARADIGMS.map((item, index) => (
                <article
                  key={item.id}
                  className={
                    (index === 0 ? 'reveal-view' : 'reveal-view-late') +
                    (item.current
                      ? ' flex min-w-0 flex-col rounded-xl border border-portal-rule-strong bg-portal-wash p-7 shadow-portal-card dark:shadow-portal-top sm:p-9'
                      : ' flex min-w-0 flex-col rounded-xl border border-portal-rule bg-portal-card p-7 shadow-portal-card dark:shadow-portal-top sm:p-9')
                  }
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-mono text-portal-eyebrow text-portal-ink-soft uppercase">
                      {item.eyebrow}
                    </p>
                    <span
                      aria-hidden
                      className="font-editorial text-4xl leading-none text-portal-highlight"
                    >
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl text-portal-ink sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-portal-ink-soft">
                    {item.summary}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm leading-6 text-portal-ink">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-portal-highlight"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {'link' in item && item.link ? (
                    <div className="mt-8 pt-1 md:mt-auto md:pt-8">
                      <Link
                        to={item.link}
                        viewTransition
                        className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-portal-brand-ink underline underline-offset-4 decoration-portal-rule-strong hover:decoration-portal-brand-ink"
                      >
                        {item.linkLabel}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>

            <div className="reveal-view mt-6">
              <SurfaceComparator />
            </div>
          </div>
        </section>

        <section
          id="themes"
          aria-labelledby="themes-title"
          className="scroll-mt-20 border-t border-portal-rule bg-portal-inset py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="reveal-view min-w-0 lg:col-span-5">
              <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                02 — 主题
              </p>
              <h2
                id="themes-title"
                className="mt-4 font-editorial text-portal-title text-balance text-portal-ink"
              >
                三套主题，各表其意。
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-portal-ink-soft">
                同一个主题 id 在 Portal 与 Admin 是两套独立配色：Portal 取纸面、品牌与高亮，Admin
                取工作台中性台阶与功能主色。明暗仍是独立维度，切换主题不会改变当前明暗；切换时整页交叉淡化，而不是硬切。
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-portal-ink">
                <li className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-portal-highlight"
                  />
                  <span>下面的预览色板取的是 Portal 表面令牌，不是管理端的色阶。</span>
                </li>
                <li className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-portal-highlight"
                  />
                  <span>
                    令牌按表面分文件维护：
                    <code className="font-mono text-xs text-portal-ink">portal.css</code> 与{' '}
                    <code className="font-mono text-xs text-portal-ink">admin.css</code>。
                  </span>
                </li>
                <li className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-portal-highlight"
                  />
                  <span>三套主题都提供完整的浅色与暗色值，没有只有暗色的主题。</span>
                </li>
                <li className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-portal-highlight"
                  />
                  <span>「动效」是独立偏好：跟随系统或显式减弱，减弱后保留内容与状态，只去掉位移与长过渡。</span>
                </li>
              </ul>
            </div>
            <div className="reveal-view-late min-w-0 lg:col-span-7">
              <div className="rounded-xl border border-portal-rule bg-portal-card p-5 shadow-portal-card dark:shadow-portal-top sm:p-8">
                <ThemeSwitcher surface="portal" />
              </div>
            </div>
          </div>
        </section>

        <section
          id="motion"
          aria-labelledby="motion-title"
          className="scroll-mt-20 border-t border-portal-rule py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                  03 — 连续性
                </p>
                <h2
                  id="motion-title"
                  className="mt-4 font-editorial text-portal-title text-balance text-portal-ink"
                >
                  先有秩序，再有过渡。
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-portal-ink-soft lg:col-span-6">
                动效不是装饰层，而是 UX 与 UI 之后的第三层责任：反馈要快、连续不能断、编排要克制。下面三件事决定了这个骨架里所有过渡的取舍。
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
              <ol className="reveal-view min-w-0 divide-y divide-portal-rule border-y border-portal-rule lg:col-span-6">
                {MOTION_GRAMMAR.map((item) => (
                  <li key={item.term} className="grid gap-1.5 py-5 sm:grid-cols-3 sm:gap-6">
                    <dt className="flex items-baseline gap-2.5">
                      <span aria-hidden className="font-mono text-xs text-portal-highlight">
                        {item.index}
                      </span>
                      <span className="font-editorial text-xl text-portal-ink">{item.term}</span>
                    </dt>
                    <dd className="text-sm leading-6 text-portal-ink-soft sm:col-span-2">
                      {item.detail}
                    </dd>
                  </li>
                ))}
              </ol>
              <div className="reveal-view-late min-w-0 lg:col-span-6">
                <MotionLab />
              </div>
            </div>
          </div>
        </section>

        <section
          id="system"
          aria-labelledby="system-title"
          className="scroll-mt-20 border-t border-portal-rule bg-portal-inset py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-view grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                  04 — 规范
                </p>
                <h2
                  id="system-title"
                  className="mt-4 font-editorial text-portal-title text-balance text-portal-ink"
                >
                  分开的是令牌，不是纪律。
                </h2>
              </div>
              <p className="max-w-2xl text-base leading-7 text-portal-ink-soft lg:col-span-6">
                三层令牌不是文档里的条款：每一层都有它包含的令牌与守住它的检查。点开叠层切换，看同一套纪律如何落在两个表面上。
              </p>
            </div>
            <div className="reveal-view-late mt-10">
              <SystemInspector />
            </div>
          </div>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-20 border-t border-portal-rule py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="reveal-view min-w-0 lg:col-span-5">
              <p className="font-mono text-portal-eyebrow text-portal-highlight uppercase">
                05 — 问答
              </p>
              <h2
                id="faq-title"
                className="mt-4 font-editorial text-portal-title text-balance text-portal-ink"
              >
                开始替换前，先回答四个问题。
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-portal-ink-soft">
                关于令牌分层、目录边界、主题扩展与动效偏好；展开与收起走行高过渡，不丢内部状态。
              </p>
            </div>
            <div className="reveal-view-late min-w-0 lg:col-span-7">
              <Accordion
                ariaLabel="常见问题"
                headingAs="h3"
                defaultOpenId="tokens"
                items={FAQ_ITEMS}
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="closing-title"
          className="border-t border-portal-inverse-rule bg-portal-inverse py-16 sm:py-20"
        >
          <div className="reveal-view mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
            <div className="min-w-0">
              <p className="font-mono text-portal-eyebrow text-portal-on-inverse-soft uppercase">
                06 — 现在开始
              </p>
              <h2
                id="closing-title"
                className="mt-4 font-editorial text-portal-title text-balance text-portal-on-inverse"
              >
                先看管理端，再回来换主题。
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-portal-on-inverse-soft">
                示例数据只保存在当前会话，刷新页面即重置；不需要登录或后端。
              </p>
            </div>
            <Link
              to="/admin"
              viewTransition
              className={buttonClassName({
                size: 'lg',
                className: 'h-12 shrink-0 rounded-xl px-7 text-base',
              })}
            >
              进入管理端
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-portal-rule">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="min-w-0">
            <BrandMark />
            <p className="mt-3 max-w-xl text-xs leading-5 text-portal-ink-soft">
              React 19、Vite 8、Tailwind CSS v4 与 react-router
              8 组成的纯前端骨架，不绑定第三方 UI 组件库。
            </p>
          </div>
          <nav aria-label="页脚导航" className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            {PORTAL_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="inline-flex min-h-6 items-center rounded-sm py-1 text-portal-ink-soft transition-colors duration-fast hover:text-portal-ink"
              >
                {section.label}
              </a>
            ))}
            <Link
              to="/model"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 text-portal-ink-soft transition-colors duration-fast hover:text-portal-ink"
            >
              设计模型
            </Link>
            <Link
              to="/admin"
              viewTransition
              className="inline-flex min-h-6 items-center rounded-sm py-1 font-medium text-portal-brand-ink underline-offset-4 hover:underline"
            >
              进入管理端
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
