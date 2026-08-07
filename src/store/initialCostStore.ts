import { create } from 'zustand'
import type { InitialCostItem } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-initial-cost'

const defaultItems: InitialCostItem[] = [
  {
    id: 'apt-rent',
    category: 'Apartment',
    item: 'Rent (initial)',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-maintenance',
    category: 'Apartment',
    item: 'Maintenance',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-fire-insurance',
    category: 'Apartment',
    item: 'Fire Insurance',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-guarantor',
    category: 'Apartment',
    item: 'Guarantor',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-key',
    category: 'Apartment',
    item: 'Key Replacement',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-coop',
    category: 'Apartment',
    item: 'Co-op Membership',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'apt-gas',
    category: 'Apartment',
    item: 'Gas Deposit',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'uni-insurance',
    category: 'University',
    item: 'Student Insurance',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-food',
    category: 'Living',
    item: 'Food (first month)',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-utilities',
    category: 'Living',
    item: 'Utilities deposit',
    mandatory: true,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-transport',
    category: 'Living',
    item: 'Transport',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-necessities',
    category: 'Living',
    item: 'Daily Necessities',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-futon',
    category: 'Living',
    item: 'Futon',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
  {
    id: 'liv-fridge',
    category: 'Living',
    item: 'Refrigerator',
    mandatory: false,
    costs: {
      best: { amount: 0, currency: 'JPY' },
      realistic: { amount: 0, currency: 'JPY' },
      worst: { amount: 0, currency: 'JPY' },
    },
  },
]

interface InitialCostStore {
  items: InitialCostItem[]
  upsert: (item: InitialCostItem) => void
  updateItem: (id: string, patch: Partial<InitialCostItem>) => void
  remove: (id: string) => void
  add: (item: InitialCostItem) => void
  reset: () => void
}

export const useInitialCostStore = create<InitialCostStore>((set) => ({
  items: loadState(STORAGE_KEY, defaultItems),
  upsert: (item) =>
    set((state) => {
      const exists = state.items.some((i) => i.id === item.id)
      const items = exists
        ? state.items.map((i) => (i.id === item.id ? item : i))
        : [...state.items, item]
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  updateItem: (id, patch) =>
    set((state) => {
      const items = state.items.map((i) => (i.id === id ? { ...i, ...patch } : i))
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  remove: (id) =>
    set((state) => {
      const items = state.items.filter((i) => i.id !== id)
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  add: (item) =>
    set((state) => {
      const items = [...state.items, item]
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  reset: () => {
    saveState(STORAGE_KEY, defaultItems)
    set({ items: defaultItems })
  },
}))
