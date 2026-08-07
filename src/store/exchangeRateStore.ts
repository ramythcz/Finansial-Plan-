import { create } from 'zustand'
import type { ExchangeRateState } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-exchange-rate'
const CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000

const defaultState: ExchangeRateState = {
  base: 'IDR',
  rates: {},
  updatedAt: null,
  manualOverrides: {},
}

interface ExchangeRateStore extends ExchangeRateState {
  setRates: (rates: Record<string, number>, base: string) => void
  setManualOverride: (currency: string, value: number | null) => void
  isCacheFresh: () => boolean
  effectiveRate: (currency: string) => number | null
  clear: () => void
}

export const useExchangeRateStore = create<ExchangeRateStore>((set, get) => ({
  ...loadState(STORAGE_KEY, defaultState),
  setRates: (rates, base) => {
    const updatedAt = new Date().toISOString()
    const next = { ...get(), base, rates, updatedAt }
    saveState(STORAGE_KEY, next)
    set(next)
  },
  setManualOverride: (currency, value) => {
    const manualOverrides = { ...get().manualOverrides }
    if (value == null) delete manualOverrides[currency]
    else manualOverrides[currency] = value
    const next = { ...get(), manualOverrides }
    saveState(STORAGE_KEY, next)
    set(next)
  },
  isCacheFresh: () => {
    const updatedAt = get().updatedAt
    if (!updatedAt) return false
    return Date.now() - new Date(updatedAt).getTime() < CACHE_MAX_AGE_MS
  },
  effectiveRate: (currency) => {
    const override = get().manualOverrides[currency]
    if (override != null) return override
    const rates = get().rates
    if (!rates || rates[currency] == null) return null
    return rates[currency]
  },
  clear: () => {
    saveState(STORAGE_KEY, defaultState)
    set({ ...defaultState })
  },
}))
