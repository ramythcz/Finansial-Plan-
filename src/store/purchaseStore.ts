import { create } from 'zustand'
import type { PurchaseItem } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-purchases'

const defaultItems: PurchaseItem[] = [
  { id: 'p-futon', item: 'Futon', priority: 'high', bought: false },
  { id: 'p-fridge', item: 'Refrigerator', priority: 'high', bought: false },
  { id: 'p-rice-cooker', item: 'Rice Cooker', priority: 'medium', bought: false },
  { id: 'p-blanket', item: 'Blanket', priority: 'medium', bought: false },
  { id: 'p-pillow', item: 'Pillow', priority: 'medium', bought: false },
  { id: 'p-table', item: 'Table', priority: 'low', bought: false },
  { id: 'p-chair', item: 'Chair', priority: 'low', bought: false },
]

interface PurchaseStore {
  items: PurchaseItem[]
  updateItem: (id: string, patch: Partial<PurchaseItem>) => void
  add: (item: PurchaseItem) => void
  remove: (id: string) => void
  reset: () => void
}

export const usePurchaseStore = create<PurchaseStore>((set) => ({
  items: loadState(STORAGE_KEY, defaultItems),
  updateItem: (id, patch) =>
    set((state) => {
      const items = state.items.map((i) => (i.id === id ? { ...i, ...patch } : i))
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  add: (item) =>
    set((state) => {
      const items = [...state.items, item]
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  remove: (id) =>
    set((state) => {
      const items = state.items.filter((i) => i.id !== id)
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  reset: () => {
    saveState(STORAGE_KEY, defaultItems)
    set({ items: defaultItems })
  },
}))
