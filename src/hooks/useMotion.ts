import { useSyncExternalStore } from 'react'
import { useUIStore } from '@/stores/uiStore'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeSystemReduced(onChange: () => void) {
  const media = window.matchMedia(REDUCED_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSystemReduced() {
  return window.matchMedia(REDUCED_QUERY).matches
}

/**
 * 动效偏好的唯一读取入口：显式「减弱」或系统 prefers-reduced-motion 都视为 reduced。
 * 组件与 hooks 需要跳过 JS 驱动的动画（FLIP、数字补间、View Transition）时读这里。
 */
export function useMotion() {
  const motion = useUIStore((state) => state.motion)
  const setMotion = useUIStore((state) => state.setMotion)
  const systemReduced = useSyncExternalStore(subscribeSystemReduced, getSystemReduced, () => false)
  const reduced = motion === 'reduced' || systemReduced
  return { motion, reduced, setMotion }
}
