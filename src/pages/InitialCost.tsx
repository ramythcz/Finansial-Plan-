import { useInitialCostStore } from '@/store/initialCostStore'
import { useSettingsStore } from '@/store/settingsStore'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SCENARIO_LABEL } from '@/lib/scenarios'
import type { Currency, InitialCostCategory, InitialCostItem, Scenario } from '@/lib/types'

const categories: InitialCostCategory[] = ['Apartment', 'University', 'Living']

const currencyOptions: Currency[] = ['JPY', 'USD', 'IDR']

export default function InitialCostPage() {
  const { items, updateItem } = useInitialCostStore()
  const { settings } = useSettingsStore()
  const selected = settings.scenario

  const setCost = (
    id: string,
    scenario: Scenario,
    field: 'amount' | 'currency',
    value: string,
  ) => {
    const item = items.find((i) => i.id === id)
    if (!item) return
    const current = item.costs[scenario]
    if (field === 'amount') {
      const num = value === '' ? 0 : Number(value)
      if (!Number.isFinite(num)) return
      updateItem(id, {
        costs: { ...item.costs, [scenario]: { ...current, amount: num } },
      })
    } else {
      updateItem(id, {
        costs: { ...item.costs, [scenario]: { ...current, currency: value as Currency } },
      })
    }
  }

  const setActual = (id: string, field: 'amount' | 'currency', value: string) => {
    const item = items.find((i) => i.id === id)
    if (!item) return
    if (field === 'amount') {
      const num = value === '' ? 0 : Number(value)
      if (!Number.isFinite(num)) return
      updateItem(id, { actual: { amount: num, currency: item.actual?.currency ?? 'JPY' } })
    } else {
      updateItem(id, { actual: { amount: item.actual?.amount ?? 0, currency: value as Currency } })
    }
  }

  const renderCostCell = (item: InitialCostItem, scenario: Scenario) => (
    <div className="flex gap-1">
      <Input
        type="number"
        value={item.costs[scenario].amount || ''}
        onChange={(e) => setCost(item.id, scenario, 'amount', e.target.value)}
        className="h-8"
        placeholder="0"
      />
      <select
        value={item.costs[scenario].currency}
        onChange={(e) => setCost(item.id, scenario, 'currency', e.target.value)}
        className="h-8 w-16 rounded-md border border-input bg-transparent px-1 text-xs"
      >
        {currencyOptions.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Biaya Awal</h1>
        <p className="text-sm text-muted-foreground">
          Isi nilai best / realistic / worst untuk setiap item. Kolom yang dipakai saat ini:{' '}
          <span className="font-medium">{SCENARIO_LABEL[selected]}</span>
        </p>
      </div>

      {categories.map((category) => {
        const catItems = items.filter((i) => i.category === category)
        if (catItems.length === 0) return null
        return (
          <Card key={category}>
            <CardHeader>
              <CardTitle className="text-lg">{category}</CardTitle>
              <CardDescription>
                {catItems.filter((i) => i.mandatory).length} item wajib ·{' '}
                {catItems.filter((i) => !i.mandatory).length} opsional
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Item</th>
                    <th className="py-2 pr-4 font-medium">Wajib</th>
                    <th className="py-2 pr-4 font-medium">Best</th>
                    <th className="py-2 pr-4 font-medium">Realistic</th>
                    <th className="py-2 pr-4 font-medium">Worst</th>
                    <th className="py-2 font-medium">Actual</th>
                  </tr>
                </thead>
                <tbody>
                  {catItems.map((item) => (
                    <tr key={item.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{item.item}</td>
                      <td className="py-2 pr-4">
                        {item.mandatory ? (
                          <span className="rounded bg-safe/15 px-1.5 py-0.5 text-xs text-safe">Ya</span>
                        ) : (
                          <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">Tidak</span>
                        )}
                      </td>
                      <td className="py-2 pr-4">{renderCostCell(item, 'best')}</td>
                      <td className="py-2 pr-4">{renderCostCell(item, 'realistic')}</td>
                      <td className="py-2 pr-4">{renderCostCell(item, 'worst')}</td>
                      <td className="py-2">
                        <div className="flex gap-1">
                          <Input
                            type="number"
                            value={item.actual?.amount ?? ''}
                            onChange={(e) => setActual(item.id, 'amount', e.target.value)}
                            className="h-8"
                            placeholder="—"
                          />
                          <select
                            value={item.actual?.currency ?? 'JPY'}
                            onChange={(e) => setActual(item.id, 'currency', e.target.value)}
                            className="h-8 w-16 rounded-md border border-input bg-transparent px-1 text-xs"
                          >
                            {currencyOptions.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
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
        )
      })}
    </div>
  )
}
