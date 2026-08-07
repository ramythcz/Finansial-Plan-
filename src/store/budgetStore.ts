import { create } from 'zustand'
import type { MonthlyBudgetItem } from '@/lib/types'
import { loadState, saveState } from '@/lib/storage'

const STORAGE_KEY = 'fp-budget'

const defaultItems: MonthlyBudgetItem[] = [
  'Rent',
  'Electricity',
  'Gas',
  'Water',
  'Internet',
  'Food',
  'Phone',
  'Transportation',
  'Entertainment',
  'Miscellaneous',
].map((name, idx) => ({
  id: `budget-${idx}`,
  item: name,
  budget: { amount: 0, currency: 'JPY' },
  actual: { amount: 0, currency: 'JPY' },
}))

interface BudgetStore {
  items: MonthlyBudgetItem[]
  updateItem: (id: string, patch: Partial<MonthlyBudgetItem>) => void
  reset: () => void
}

export const useBudgetStore = create<BudgetStore>((set) => ({
  items: loadState(STORAGE_KEY, defaultItems),
  updateItem: (id, patch) =>
    set((state) => {
      const items = state.items.map((i) => (i.id === id ? { ...i, ...patch } : i))
      saveState(STORAGE_KEY, items)
      return { items }
    }),
  reset: () => {
    saveState(STORAGE_KEY, defaultItems)
    set({ items: defaultItems })
  },
}))
