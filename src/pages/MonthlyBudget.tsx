import { useBudgetStore } from '@/store/budgetStore'
import { formatAmount } from '@/lib/currency'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Currency } from '@/lib/types'

const currencyOptions: Currency[] = ['JPY', 'USD', 'IDR']

export default function MonthlyBudgetPage() {
  const { items, updateItem } = useBudgetStore()

  const totalBudget = items.reduce((acc, i) => acc + i.budget.amount, 0)
  const totalActual = items.reduce((acc, i) => acc + i.actual.amount, 0)
  const totalSaving = totalBudget - totalActual
  const savingRate = totalBudget > 0 ? (totalSaving / totalBudget) * 100 : 0

  const setField = (id: string, which: 'budget' | 'actual', field: 'amount' | 'currency', value: string) => {
    const item = items.find((i) => i.id === id)
    if (!item) return
    const target = item[which]
    if (field === 'amount') {
      const num = value === '' ? 0 : Number(value)
      if (!Number.isFinite(num)) return
      updateItem(id, { [which]: { ...target, amount: num } })
    } else {
      updateItem(id, { [which]: { ...target, currency: value as Currency } })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Budget Bulanan</h1>
        <p className="text-sm text-muted-foreground">Budget vs actual per kategori.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{formatAmount(totalBudget, 'JPY')}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Actual</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-critical">{formatAmount(totalActual, 'JPY')}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Tabungan</CardTitle></CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-safe">{formatAmount(totalSaving, 'JPY')}</p>
            <p className="text-xs text-muted-foreground">Rasio tabungan: {savingRate.toFixed(1)}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Kategori</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Item</th>
                <th className="py-2 pr-4 font-medium">Budget</th>
                <th className="py-2 font-medium">Actual</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-medium">{item.item}</td>
                  <td className="py-2 pr-4">
                    <div className="flex gap-1">
                      <Input
                        type="number"
                        value={item.budget.amount || ''}
                        onChange={(e) => setField(item.id, 'budget', 'amount', e.target.value)}
                        className="h-8"
                        placeholder="0"
                      />
                      <select
                        value={item.budget.currency}
                        onChange={(e) => setField(item.id, 'budget', 'currency', e.target.value)}
                        className="h-8 w-16 rounded-md border border-input bg-transparent px-1 text-xs"
                      >
                        {currencyOptions.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="py-2">
                    <div className="flex gap-1">
                      <Input
                        type="number"
                        value={item.actual.amount || ''}
                        onChange={(e) => setField(item.id, 'actual', 'amount', e.target.value)}
                        className="h-8"
                        placeholder="0"
                      />
                      <select
                        value={item.actual.currency}
                        onChange={(e) => setField(item.id, 'actual', 'currency', e.target.value)}
                        className="h-8 w-16 rounded-md border border-input bg-transparent px-1 text-xs"
                      >
                        {currencyOptions.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
