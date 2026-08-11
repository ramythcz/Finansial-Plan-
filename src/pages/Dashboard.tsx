import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, AreaChart, Area } from 'recharts'
import { useDashboardData } from '@/hooks/useDashboardData'
import { useInitialCostStore } from '@/store/initialCostStore'
import { useBudgetStore } from '@/store/budgetStore'
import { useSettingsStore } from '@/store/settingsStore'
import { useExchangeRateStore } from '@/store/exchangeRateStore'
import { formatAmount, convertMoney } from '@/lib/currency'
import { StatCard } from '@/components/widgets/stat-card'
import { StatusBadge } from '@/components/widgets/status-badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const PIE_COLORS = ['#16a34a', '#ca8a04', '#dc2626', '#2563eb', '#7c3aed', '#0ea5e9', '#f97316']

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="flex h-[280px] flex-col items-center justify-center gap-2 rounded-md border border-dashed text-center">
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}

export default function DashboardPage() {
  const data = useDashboardData()
  const { settings } = useSettingsStore()
  const exchange = useExchangeRateStore()
  const { items: initialItems } = useInitialCostStore()
  const { items: budgetItems } = useBudgetStore()

  const currency = settings.displayCurrency
  const rates = data.rates

  const catTotal: Record<string, number> = {}
  initialItems.forEach((item) => {
    const cost = item.costs[settings.scenario]
    const val = convertMoney(cost, currency, rates)
    catTotal[item.category] = (catTotal[item.category] ?? 0) + val
  })

  const expenseData = Object.entries(catTotal).map(([name, value]) => ({ name, value }))

  const budgetVsExpense = budgetItems
    .filter((i) => i.budget.amount > 0 || i.actual.amount > 0)
    .map((i) => ({
      name: i.item,
      Budget: convertMoney(i.budget, currency, rates),
      Actual: convertMoney(i.actual, currency, rates),
    }))

  const cashflowData = [
    { month: 'Sept', saldo: data.totalFund },
    { month: 'Okt', saldo: Math.max(0, data.totalFund - data.initialCost) },
    { month: 'Nov', saldo: Math.max(0, data.totalFund - data.initialCost - data.monthlyActual) },
    { month: 'Des', saldo: Math.max(0, data.totalFund - data.initialCost - data.monthlyActual * 2) },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Ringkasan keuangan Anda.</p>
        </div>
        <StatusBadge status={data.status} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Dana" value={formatAmount(data.totalFund, currency)} />
        <StatCard label="Biaya Awal" value={formatAmount(data.initialCost, currency)} tone="negative" />
        <StatCard label="Sisa Budget" value={formatAmount(data.remainingBudget, currency)} tone={data.status === 'critical' ? 'negative' : data.status === 'moderate' ? 'warning' : 'positive'} />
        <StatCard label="Pengeluaran Bulanan" value={formatAmount(data.monthlyActual, currency)} />
        <StatCard
          label="Estimasi Tabungan"
          value={formatAmount(data.monthlySaving, currency)}
          tone={data.monthlySaving >= 0 ? 'positive' : 'negative'}
          sub={`Rasio tabungan: ${data.savingRate.toFixed(1)}%`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Biaya Awal</CardTitle>
            <CardDescription>Berdasarkan skenario {settings.scenario}.</CardDescription>
          </CardHeader>
          <CardContent>
            {expenseData.length === 0 ? (
              <EmptyChart message="Belum ada biaya awal. Isi di halaman Biaya Awal." />
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={expenseData} dataKey="value" nameKey="name" outerRadius={90} label>
                    {expenseData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatAmount(Number(v), currency)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Budget vs Pengeluaran</CardTitle>
            <CardDescription>Per kategori bulanan.</CardDescription>
          </CardHeader>
          <CardContent>
            {budgetVsExpense.length === 0 ? (
              <EmptyChart message="Belum ada budget bulanan. Isi di halaman Budget Bulanan." />
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={budgetVsExpense}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={10} />
                  <YAxis fontSize={10} />
                  <Tooltip formatter={(v) => formatAmount(Number(v), currency)} />
                  <Legend />
                  <Bar dataKey="Budget" fill="#2563eb" />
                  <Bar dataKey="Actual" fill="#dc2626" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cashflow Bulanan</CardTitle>
          <CardDescription>Perkiraan saldo dari bulan ke bulan.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={cashflowData}>
              <defs>
                <linearGradient id="saldo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis fontSize={10} />
              <Tooltip formatter={(v) => formatAmount(Number(v), currency)} />
              <Area type="monotone" dataKey="saldo" stroke="#2563eb" fill="url(#saldo)" name="Saldo" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Kurs</CardTitle>
          <CardDescription>
            Terakhir diperbarui:{' '}
            {exchange.updatedAt
              ? new Date(exchange.updatedAt).toLocaleString('id-ID')
              : 'belum ada data'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {(['USD', 'JPY', 'IDR'] as const).map((c) => {
            const idr = exchange.effectiveRate('IDR')
            const cur = c === 'USD' ? idr : exchange.effectiveRate(c)
            const rate = idr != null && cur != null && cur !== 0 ? (c === 'USD' ? idr : idr / cur) : null
            return (
              <div key={c} className="rounded-md border px-4 py-2 text-sm">
                <span className="font-medium">{c}</span> 1 ={' '}
                <span>{rate != null ? rate.toFixed(2) : '—'} IDR</span>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
