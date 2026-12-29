import type { MotionPreference, SurfaceId, ThemeId, ThemeMode } from '@/types/theme'

export const DEFAULT_THEME: ThemeId = 'studio-slate'
export const DEFAULT_MODE: ThemeMode = 'system'
export const DEFAULT_MOTION: MotionPreference = 'system'

/* 存储 key 与 index.html 防闪烁脚本保持一致 */
export const THEME_STORAGE_KEY = 'ui-theme'
export const MODE_STORAGE_KEY = 'ui-mode'
export const MOTION_STORAGE_KEY = 'ui-motion'

/** 主题切换器缩略预览色板：按表面取该主题 × 明暗的真实令牌值（见 docs/reference/themes.md） */
export interface ThemePreviewPalette {
  canvas: string
  surface: string
  inset: string
  accent: string
  line: string
}

export interface ThemeMeta {
  id: ThemeId
  label: string
  hint: string
  /** 每个表面各自一套预览色板：Portal 与 Admin 的令牌取值不同，预览不能共用 */
  preview: Record<
    SurfaceId,
    {
      light: ThemePreviewPalette
      dark: ThemePreviewPalette
    }
  >
}

export const THEMES: readonly ThemeMeta[] = [
  {
    id: 'studio-slate',
    label: '晨曦石板',
    hint: '冷灰，群青蓝',
    preview: {
      portal: {
        light: {
          canvas: '#f5f3ee',
          surface: '#fffdf8',
          inset: '#ece8df',
          accent: '#1b46be',
          line: '#ddd7ca',
        },
        dark: {
          canvas: '#101216',
          surface: '#171a21',
          inset: '#1d212a',
          accent: '#9dbbff',
          line: '#2a2f3a',
        },
      },
      admin: {
        light: {
          canvas: '#f8fafc',
          surface: '#ffffff',
          inset: '#f1f5f9',
          accent: '#225ad6',
          line: '#e2e8f0',
        },
        dark: {
          canvas: '#0b0d12',
          surface: '#151922',
          inset: '#0f1218',
          accent: '#68aafa',
          line: '#262c38',
        },
      },
    },
  },
  {
    id: 'warm-editorial',
    label: '暖绒典藏',
    hint: '燕麦纸，琥珀',
    preview: {
      portal: {
        light: {
          canvas: '#f6efe2',
          surface: '#fffbf3',
          inset: '#efe5d3',
          accent: '#8e2f10',
          line: '#dfd2bd',
        },
        dark: {
          canvas: '#15110c',
          surface: '#1e1812',
          inset: '#261e16',
          accent: '#f4b184',
          line: '#33291f',
        },
      },
      admin: {
        light: {
          canvas: '#faf8f5',
          surface: '#fffdfa',
          inset: '#f5f1ea',
          accent: '#9d4808',
          line: '#e7e0d4',
        },
        dark: {
          canvas: '#14110e',
          surface: '#1e1a15',
          inset: '#18140f',
          accent: '#f59e0b',
          line: '#2e2820',
        },
      },
    },
  },
  {
    id: 'nordic-emerald',
    label: '北欧松墨',
    hint: '雾灰，冷杉绿',
    preview: {
      portal: {
        light: {
          canvas: '#f1f4f0',
          surface: '#fbfdfa',
          inset: '#e6ece7',
          accent: '#12512b',
          line: '#d3ddd5',
        },
        dark: {
          canvas: '#0c120f',
          surface: '#131b16',
          inset: '#1a241e',
          accent: '#8adfb0',
          line: '#24322a',
        },
      },
      admin: {
        light: {
          canvas: '#f5f7f6',
          surface: '#ffffff',
          inset: '#f0f3f1',
          accent: '#046f50',
          line: '#e1e7e3',
        },
        dark: {
          canvas: '#0c110f',
          surface: '#141b18',
          inset: '#0f1513',
          accent: '#34d399',
          line: '#24302b',
        },
      },
    },
  },
]

export const MODES: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '跟随系统' },
]

export const MOTION_OPTIONS: readonly { value: MotionPreference; label: string }[] = [
  { value: 'system', label: '跟随系统' },
  { value: 'reduced', label: '减弱' },
]

const THEME_IDS = THEMES.map((theme) => theme.id)
const THEME_MODES = MODES.map((mode) => mode.value)
const MOTION_VALUES = MOTION_OPTIONS.map((option) => option.value)

export function isThemeId(value: string): value is ThemeId {
  return THEME_IDS.includes(value as ThemeId)
}

export function isThemeMode(value: string): value is ThemeMode {
  return THEME_MODES.includes(value as ThemeMode)
}

export function isMotionPreference(value: string): value is MotionPreference {
  return MOTION_VALUES.includes(value as MotionPreference)
}
