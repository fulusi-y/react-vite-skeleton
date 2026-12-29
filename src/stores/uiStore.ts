import { create } from 'zustand'
import {
  DEFAULT_MODE,
  DEFAULT_MOTION,
  DEFAULT_THEME,
  MODE_STORAGE_KEY,
  MOTION_STORAGE_KEY,
  THEME_STORAGE_KEY,
  isMotionPreference,
  isThemeId,
  isThemeMode,
} from '@/constants/theme'
import { readStorage, writeStorage } from '@/lib/storage'
import type { MotionPreference, ThemeId, ThemeMode } from '@/types/theme'

function readStoredTheme(): ThemeId {
  const value = readStorage(THEME_STORAGE_KEY)
  return value && isThemeId(value) ? value : DEFAULT_THEME
}

function readStoredMode(): ThemeMode {
  const value = readStorage(MODE_STORAGE_KEY)
  return value && isThemeMode(value) ? value : DEFAULT_MODE
}

function readStoredMotion(): MotionPreference {
  const value = readStorage(MOTION_STORAGE_KEY)
  return value && isMotionPreference(value) ? value : DEFAULT_MOTION
}

interface UIStore {
  theme: ThemeId
  mode: ThemeMode
  motion: MotionPreference
  setTheme: (theme: ThemeId) => void
  setMode: (mode: ThemeMode) => void
  setMotion: (motion: MotionPreference) => void
}

export const useUIStore = create<UIStore>()((set) => ({
  theme: readStoredTheme(),
  mode: readStoredMode(),
  motion: readStoredMotion(),
  setTheme: (theme) => {
    writeStorage(THEME_STORAGE_KEY, theme)
    set({ theme })
  },
  setMode: (mode) => {
    writeStorage(MODE_STORAGE_KEY, mode)
    set({ mode })
  },
  setMotion: (motion) => {
    writeStorage(MOTION_STORAGE_KEY, motion)
    set({ motion })
  },
}))
