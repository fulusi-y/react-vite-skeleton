/**
 * 站点级常量：外壳与页面从这里取文案，不在组件里写死。
 * 落地新项目时替换为项目身份；index.html 的 <title> 是静态的，需一并同步。
 */
export const SITE = {
  name: 'Skeleton',
  description:
    'React 19 · Vite 8 · Tailwind CSS v4 前端骨架。不绑定第三方 UI 库，Portal 与 Admin 各自拥有独立令牌层。',
  version: '0.1.0',
} as const
