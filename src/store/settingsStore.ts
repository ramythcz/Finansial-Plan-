import { create } from 'zustand'
import type { Settings } from '@/lib/types'
import { saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-settings'
const SETTINGS_VERSION = 2

const defaultSettings: Settings = {
  personalFund: { amount: 157000, currency: 'JPY' },
  parentSupport: { amount: 78750000, currency: 'JPY' },
  emergencyTarget: { amount: 30000, currency: 'JPY' },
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

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSettings
    const parsed = JSON.parse(raw) as { version?: number } & Partial<Settings>
    // Reset to defaults on version bump or old (non-Money) shape
    if (parsed.version !== SETTINGS_VERSION) return defaultSettings
    if (typeof (parsed as Record<string, unknown>).personalFund !== 'object') return defaultSettings
    return { ...defaultSettings, ...parsed }
  } catch {
    return defaultSettings
  }
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: loadSettings(),
  update: (patch) =>
    set((state) => {
      const next = { ...state.settings, ...patch, version: SETTINGS_VERSION }
      saveState(STORAGE_KEY, next)
      return { settings: next }
    }),
  reset: () => {
    saveState(STORAGE_KEY, { ...defaultSettings, version: SETTINGS_VERSION })
    set({ settings: defaultSettings })
  },
}))
