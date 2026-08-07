import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useRefundStore } from '@/store/refundStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatAmount } from '@/lib/currency'
import type { Currency } from '@/lib/types'

const currencyOptions: Currency[] = ['JPY', 'USD', 'IDR']

export default function RefundsPage() {
  const { items, updateItem, add, remove } = useRefundStore()
  const [newItem, setNewItem] = useState('')

  const totalRefundable = items.reduce((acc, i) => acc + (i.refundable ? i.amount.amount : 0), 0)
  const totalReturned = items.reduce((acc, i) => acc + (i.returned ? i.amount.amount : 0), 0)

  const addItem = () => {
    if (!newItem.trim()) return
    add({
      id: `r-${Date.now()}`,
      item: newItem.trim(),
      amount: { amount: 0, currency: 'JPY' },
      refundable: true,
      returned: false,
    })
    setNewItem('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Refund</h1>
        <p className="text-sm text-muted-foreground">Pelacakan biaya yang dapat kembali.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Refundable</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">{formatAmount(totalRefundable, 'JPY')}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Sudah Kembali</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-safe">{formatAmount(totalReturned, 'JPY')}</p></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daftar Refund</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
              placeholder="Tambah item refund..."
            />
            <Button onClick={addItem}>Tambah</Button>
          </div>

          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center gap-3 rounded-md border px-3 py-2">
              <input
                type="checkbox"
                checked={item.returned}
                onChange={(e) => updateItem(item.id, { returned: e.target.checked })}
                className="h-4 w-4 accent-safe"
              />
              <span className={`flex-1 font-medium ${item.returned ? 'line-through text-muted-foreground' : ''}`}>
                {item.item}
              </span>
              <label className="flex items-center gap-1 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={item.refundable}
                  onChange={(e) => updateItem(item.id, { refundable: e.target.checked })}
                  className="h-3.5 w-3.5"
                />
                Refundable
              </label>
              <Input
                type="number"
                value={item.amount.amount || ''}
                onChange={(e) => {
                  const num = e.target.value === '' ? 0 : Number(e.target.value)
                  if (!Number.isFinite(num)) return
                  updateItem(item.id, { amount: { ...item.amount, amount: num } })
                }}
                className="h-8 w-28"
                placeholder="Jumlah"
              />
              <select
                value={item.amount.currency}
                onChange={(e) =>
                  updateItem(item.id, { amount: { ...item.amount, currency: e.target.value as Currency } })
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
            <p className="py-4 text-center text-sm text-muted-foreground">Belum ada item refund.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
