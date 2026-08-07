import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { usePurchaseStore } from '@/store/purchaseStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatAmount } from '@/lib/currency'
import type { Currency, PurchasePriority } from '@/lib/types'

const priorityOptions: PurchasePriority[] = ['high', 'medium', 'low']
const currencyOptions: Currency[] = ['JPY', 'USD', 'IDR']

const priorityStyle: Record<PurchasePriority, string> = {
  high: 'bg-critical/15 text-critical',
  medium: 'bg-moderate/20 text-moderate',
  low: 'bg-muted text-muted-foreground',
}

const priorityLabel: Record<PurchasePriority, string> = {
  high: 'Tinggi',
  medium: 'Sedang',
  low: 'Rendah',
}

export default function PurchasesPage() {
  const { items, updateItem, add, remove } = usePurchaseStore()
  const [newItem, setNewItem] = useState('')

  const purchased = items.filter((i) => i.bought).length
  const pct = items.length > 0 ? Math.round((purchased / items.length) * 100) : 0
  const totalCost = items.reduce((acc, i) => acc + (i.cost?.amount ?? 0), 0)

  const addItem = () => {
    if (!newItem.trim()) return
    add({ id: `p-${Date.now()}`, item: newItem.trim(), priority: 'medium', bought: false })
    setNewItem('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Belanja</h1>
        <p className="text-sm text-muted-foreground">Checklist pembelian barang sebelum/saat tinggal.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progress Pembelian</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {purchased} dari {items.length} barang dibeli
            </span>
            <span className="font-medium">{pct}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-safe transition-all" style={{ width: `${pct}%` }} />
          </div>
          {totalCost > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">
              Total biaya (native): {formatAmount(totalCost, 'JPY')}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daftar Barang</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
              placeholder="Tambah barang baru..."
            />
            <Button onClick={addItem}>Tambah</Button>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 rounded-md border px-3 py-2 ${item.bought ? 'bg-muted/40' : ''}`}
            >
              <input
                type="checkbox"
                checked={item.bought}
                onChange={(e) => updateItem(item.id, { bought: e.target.checked })}
                className="h-4 w-4 accent-safe"
              />
              <span className={`flex-1 font-medium ${item.bought ? 'line-through text-muted-foreground' : ''}`}>
                {item.item}
              </span>
              <select
                value={item.priority}
                onChange={(e) => updateItem(item.id, { priority: e.target.value as PurchasePriority })}
                className={`h-8 rounded-md border border-input bg-transparent px-2 text-xs font-medium ${priorityStyle[item.priority]}`}
              >
                {priorityOptions.map((p) => (
                  <option key={p} value={p}>{priorityLabel[p]}</option>
                ))}
              </select>
              <Input
                type="number"
                value={item.cost?.amount ?? ''}
                onChange={(e) => {
                  const num = e.target.value === '' ? 0 : Number(e.target.value)
                  if (!Number.isFinite(num)) return
                  updateItem(item.id, { cost: { amount: num, currency: item.cost?.currency ?? 'JPY' } })
                }}
                className="h-8 w-28"
                placeholder="Biaya"
              />
              <select
                value={item.cost?.currency ?? 'JPY'}
                onChange={(e) =>
                  updateItem(item.id, { cost: { amount: item.cost?.amount ?? 0, currency: e.target.value as Currency } })
                }
                className="h-8 w-16 rounded-md border border-input bg-transparent px-1 text-xs"
              >
                {currencyOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <Button variant="ghost" size="icon" onClick={() => remove(item.id)} aria-label="Hapus">
                <Trash2 className="h-4 w-4 text-critical" />
              </Button>
            </div>
          ))}
          {items.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">Belum ada barang.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
