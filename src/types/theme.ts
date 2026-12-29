export type ThemeId = 'studio-slate' | 'warm-editorial' | 'nordic-emerald'

/** 明暗是独立于主题的维度；system 跟随系统偏好 */
export type ThemeMode = 'light' | 'dark' | 'system'

export type ResolvedMode = 'light' | 'dark'

/** 动效偏好：system 跟随系统 prefers-reduced-motion，reduced 显式减弱（写到 html[data-motion]） */
export type MotionPreference = 'system' | 'reduced'

/** 设计令牌的两个表面作用域：Portal 门户与 Admin 管理端各自拥有独立令牌层 */
export type SurfaceId = 'portal' | 'admin'
