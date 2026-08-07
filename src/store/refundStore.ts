import { create } from 'zustand'
import type { RefundItem } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-refunds'

const defaultItems: RefundItem[] = [
  { id: 'r-gas', item: 'Gas Deposit', amount: { amount: 0, currency: 'JPY' }, refundable: true, returned: false },
  { id: 'r-coop', item: 'Co-op Membership', amount: { amount: 0, currency: 'JPY' }, refundable: true, returned: false },
]

interface RefundStore {
  items: RefundItem[]
  updateItem: (id: string, patch: Partial<RefundItem>) => void
  add: (item: RefundItem) => void
  remove: (id: string) => void
  reset: () => void
}

export const useRefundStore = create<RefundStore>((set) => ({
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
