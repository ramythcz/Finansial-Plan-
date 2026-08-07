import { useDashboardData } from '@/hooks/useDashboardData'
import { formatAmount } from '@/lib/currency'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CashflowPage() {
  const data = useDashboardData()
  const currency = data.displayCurrency

  const rows = [
    {
      month: 'September',
      events: [
        { label: 'Dana awal masuk', amount: data.totalFund, type: 'in' as const },
        { label: 'Biaya awal & apartemen', amount: -data.initialCost, type: 'out' as const },
      ],
    },
    {
      month: 'Oktober',
      events: [{ label: 'Pengeluaran bulanan', amount: -data.monthlyActual, type: 'out' as const }],
    },
    {
      month: 'November',
      events: [{ label: 'Pengeluaran bulanan', amount: -data.monthlyActual, type: 'out' as const }],
    },
    {
      month: 'Desember',
      events: [{ label: 'Pengeluaran bulanan', amount: -data.monthlyActual, type: 'out' as const }],
    },
  ]

  let running = data.totalFund
  const withSaldo = rows.map((row) => {
    let monthNet = 0
    const events = row.events.map((e) => {
      const net = e.amount
      monthNet += net
      return { ...e, net }
    })
    running += monthNet
    return { ...row, events, saldo: running }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cashflow</h1>
        <p className="text-sm text-muted-foreground">
          Arus kas bulanan sampai beasiswa pertama cair.
        </p>
      </div>

      {withSaldo.map((row) => (
        <Card key={row.month}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{row.month}</CardTitle>
              <span className="text-sm text-muted-foreground">
                Saldo akhir:{' '}
                <span className={`font-bold ${row.saldo >= 0 ? 'text-safe' : 'text-critical'}`}>
                  {formatAmount(row.saldo, currency)}
                </span>
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {row.events.map((e, i) => (
              <div key={i} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <span>{e.label}</span>
                <span className={e.amount >= 0 ? 'font-medium text-safe' : 'font-medium text-critical'}>
                  {e.amount >= 0 ? '+' : ''}
                  {formatAmount(e.amount, currency)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
