import type { AccordionItem } from '@/components/ui/Accordion'

export interface PortalSection {
  id: string
  /** 顶栏导航短标签 */
  label: string
}

/** 首页分区顺序：滚动侦测、顶栏导航与页脚链接共用同一份清单 */
export const PORTAL_SECTIONS: readonly PortalSection[] = [
  { id: 'surfaces', label: '范式' },
  { id: 'themes', label: '主题' },
  { id: 'motion', label: '动效' },
  { id: 'system', label: '规范' },
  { id: 'faq', label: '问答' },
]

const inlineCodeClass = 'font-mono text-xs text-portal-ink'

export const FAQ_ITEMS: readonly AccordionItem[] = [
  {
    id: 'tokens',
    title: 'Portal 与 Admin 为什么不共用一套语义令牌？',
    content: (
      <p>
        两个页面的任务不同：Portal 负责解释与说服，需要纸面色、品牌色与编辑体大标题；Admin
        服务高频操作，需要紧凑的工作台台阶与克制的功能色。共享一套词表会让两边互相妥协，所以各自在{' '}
        <code className={inlineCodeClass}>portal.css</code> 与{' '}
        <code className={inlineCodeClass}>admin.css</code>{' '}
        维护完整词表，只共享字体原语、无障碍行为与共享组件的交互内核。
      </p>
    ),
  },
  {
    id: 'structure',
    title: '新增页面或业务模块应该放在哪里？',
    content: (
      <p>
        路由页面放 <code className={inlineCodeClass}>pages/</code>
        ，业务按域垂直切片放 <code className={inlineCodeClass}>features/&lt;模块&gt;/</code>
        ，取数与状态读写统一走 <code className={inlineCodeClass}>hooks/</code>
        （跨模块放 <code className={inlineCodeClass}>src/hooks/</code>
        ，仅本模块放模块内的 <code className={inlineCodeClass}>hooks/</code>
        ）；出现第二个消费者的组件再提升到{' '}
        <code className={inlineCodeClass}>components/common/</code>。
      </p>
    ),
  },
  {
    id: 'theme',
    title: '如何新增一套主题？',
    content: (
      <p>
        按 <code className={inlineCodeClass}>docs/reference/themes.md</code>{' '}
        推导浅色与暗色两组色值：同时改 <code className={inlineCodeClass}>portal.css</code> 与{' '}
        <code className={inlineCodeClass}>admin.css</code>
        ，同步 <code className={inlineCodeClass}>constants/theme.ts</code> 的{' '}
        <code className={inlineCodeClass}>THEMES</code>、<code className={inlineCodeClass}>types/theme.ts</code>{' '}
        与 <code className={inlineCodeClass}>index.html</code> 的{' '}
        <code className={inlineCodeClass}>validThemes</code>，最后运行{' '}
        <code className={inlineCodeClass}>npm run check:themes</code> 与{' '}
        <code className={inlineCodeClass}>npm run check:ui</code> 校验同步与对比度。
      </p>
    ),
  },
  {
    id: 'motion',
    title: '动效偏好在哪里改？减弱动效后会发生什么？',
    content: (
      <p>
        在「主题」区的主题切换器里选「动效 → 减弱」，或直接使用系统的减弱动态效果设置。减弱后保留全部内容与状态切换：去掉位移、滚动揭示与视差，过渡只保留 ≤ 120ms
        的透明度变化，路由与主题切换瞬间完成，列表重排直接落到新位置。
      </p>
    ),
  },
]
