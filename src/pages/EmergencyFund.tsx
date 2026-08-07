import { useDashboardData } from '@/hooks/useDashboardData'
import { formatAmount } from '@/lib/currency'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/widgets/status-badge'

export default function EmergencyFundPage() {
  const data = useDashboardData()
  const currency = data.displayCurrency

  const remainingPct = data.emergencyTarget > 0 ? Math.min(100, (data.remainingBudget / data.emergencyTarget) * 100) : 0
  const isSafe = data.remainingBudget > data.emergencyTarget

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dana Darurat</h1>
        <p className="text-sm text-muted-foreground">Mengukur keamanan finansial Anda.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Status</span>
              <StatusBadge status={data.status} />
            </CardTitle>
            <CardDescription>Remaining budget vs target dana darurat.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Remaining budget</span>
              <span className={`font-bold ${isSafe ? 'text-safe' : 'text-critical'}`}>
                {formatAmount(data.remainingBudget, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Target dana darurat</span>
              <span className="font-medium">{formatAmount(data.emergencyTarget, currency)}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${isSafe ? 'bg-safe' : 'bg-critical'}`}
                style={{ width: `${remainingPct}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {isSafe
                ? '🟢 Aman: sisa budget Anda di atas target dana darurat.'
                : '🔴 Warning: sisa budget Anda di bawah target dana darurat.'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tolok Ukur</CardTitle>
            <CardDescription>Ambang batas status keamanan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <span>🟢 Aman</span>
              <span className="font-medium">&gt; 70.000 JPY</span>
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <span>🟡 Sedang</span>
              <span className="font-medium">30.000 – 70.000 JPY</span>
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <span>🔴 Kritis</span>
              <span className="font-medium">&lt; 30.000 JPY</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
