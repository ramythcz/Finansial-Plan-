import { create } from 'zustand'
import type { Settings } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-settings'

const defaultSettings: Settings = {
  personalFundUSD: 1000,
  parentSupportIDR: 5000000,
  emergencyTargetJPY: 30000,
  arrivalDate: null,
  apartment: '',
  floor: null,
  firstMextPayment: null,
  scenario: 'realistic',
  displayCurrency: 'JPY',
}

interface SettingsState {
  settings: Settings
  update: (patch: Partial<Settings>) => void
  reset: () => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: loadState(STORAGE_KEY, defaultSettings),
  update: (patch) =>
    set((state) => {
      const next = { ...state.settings, ...patch }
      saveState(STORAGE_KEY, next)
      return { settings: next }
    }),
  reset: () => {
    saveState(STORAGE_KEY, defaultSettings)
    set({ settings: defaultSettings })
  },
}))
