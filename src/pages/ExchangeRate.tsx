import { useState } from 'react'
import { RefreshCcw, Loader2 } from 'lucide-react'
import { useExchangeRateStore } from '@/store/exchangeRateStore'
import { fetchRates } from '@/lib/api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ExchangeRatePage() {
  const { updatedAt, manualOverrides, isCacheFresh, effectiveRate, setRates, setManualOverride } =
    useExchangeRateStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchRates()
      setRates(data.rates, data.base)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengambil kurs. Gunakan manual override.')
    } finally {
      setLoading(false)
    }
  }

  const currencies = ['USD', 'JPY'] as const

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Kurs</h1>
        <p className="text-sm text-muted-foreground">
          Kurs diambil otomatis dari Frankfurter API (per 1 USD).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Live Data</span>
            <Button onClick={refresh} disabled={loading} variant="outline" size="sm">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCcw className="h-4 w-4" />}
              Refresh
            </Button>
          </CardTitle>
          <CardDescription>
            {updatedAt
              ? `Terakhir diperbarui: ${new Date(updatedAt).toLocaleString('id-ID')}`
              : 'Belum ada data. Klik Refresh untuk mengambil kurs.'}
            {isCacheFresh() && <span className="ml-2 text-safe">· Fresh</span>}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <p className="mb-4 rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="space-y-4">
            {currencies.map((currency) => {
              const idrRate = (() => {
                const idr = effectiveRate('IDR')
                if (idr == null) return null
                if (currency === 'USD') return idr
                const cur = effectiveRate(currency)
                if (cur == null || cur === 0) return null
                return idr / cur
              })()
              return (
                <div key={currency} className="grid gap-2 sm:grid-cols-2 sm:items-end">
                  <div className="space-y-2">
                    <Label htmlFor={`rate-${currency}`}>
                      {currency} → IDR (manual override)
                    </Label>
                    <Input
                      id={`rate-${currency}`}
                      type="number"
                      step="any"
                      placeholder={idrRate != null ? `Auto: ${idrRate.toFixed(2)}` : 'Auto: -'}
                      value={manualOverrides[currency] ?? ''}
                      onChange={(e) => {
                        const v = e.target.value
                        if (v === '') setManualOverride(currency, null)
                        else {
                          const num = Number(v)
                          if (Number.isFinite(num)) setManualOverride(currency, num)
                        }
                      }}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Kurs aktif:{' '}
                    <span className="font-medium text-foreground">
                      {idrRate != null
                        ? `${currency} 1 = ${idrRate.toFixed(2)} IDR`
                        : 'Tidak tersedia'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
