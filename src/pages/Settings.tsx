import { useSettingsStore } from '@/store/settingsStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SCENARIO_LABEL } from '@/lib/scenarios'
import type { Currency, Scenario } from '@/lib/types'

const currencyOptions: Currency[] = ['JPY', 'USD', 'IDR']

export default function SettingsPage() {
  const { settings, update } = useSettingsStore()

  const setDate = (key: 'arrivalDate' | 'firstMextPayment', value: string) => {
    update({ [key]: value || null } as Partial<typeof settings>)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Pengaturan pribadi dan skenario perhitungan.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal</CardTitle>
            <CardDescription>Dana pribadi dan dukungan orang tua.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="personal-fund">Personal Fund</Label>
              <div className="flex gap-2">
                <Input
                  id="personal-fund"
                  type="number"
                  className="flex-1"
                  value={settings.personalFund.amount || ''}
                  onChange={(e) =>
                    update({
                      personalFund: {
                        ...settings.personalFund,
                        amount: e.target.value === '' ? 0 : Number(e.target.value),
                      },
                    })
                  }
                />
                <select
                  className="w-24 rounded-md border border-input bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={settings.personalFund.currency}
                  onChange={(e) =>
                    update({ personalFund: { ...settings.personalFund, currency: e.target.value as Currency } })
                  }
                >
                  {currencyOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="parent-support">Parent Support</Label>
              <div className="flex gap-2">
                <Input
                  id="parent-support"
                  type="number"
                  className="flex-1"
                  value={settings.parentSupport.amount || ''}
                  onChange={(e) =>
                    update({
                      parentSupport: {
                        ...settings.parentSupport,
                        amount: e.target.value === '' ? 0 : Number(e.target.value),
                      },
                    })
                  }
                />
                <select
                  className="w-24 rounded-md border border-input bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={settings.parentSupport.currency}
                  onChange={(e) =>
                    update({ parentSupport: { ...settings.parentSupport, currency: e.target.value as Currency } })
                  }
                >
                  {currencyOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergency-target">Emergency Target</Label>
              <div className="flex gap-2">
                <Input
                  id="emergency-target"
                  type="number"
                  className="flex-1"
                  value={settings.emergencyTarget.amount || ''}
                  onChange={(e) =>
                    update({
                      emergencyTarget: {
                        ...settings.emergencyTarget,
                        amount: e.target.value === '' ? 0 : Number(e.target.value),
                      },
                    })
                  }
                />
                <select
                  className="w-24 rounded-md border border-input bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={settings.emergencyTarget.currency}
                  onChange={(e) =>
                    update({
                      emergencyTarget: {
                        ...settings.emergencyTarget,
                        currency: e.target.value as Currency,
                      },
                    })
                  }
                >
                  {currencyOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kedatangan</CardTitle>
            <CardDescription>Informasi kedatangan dan apartemen.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="arrival-date">Tanggal Kedatangan</Label>
              <Input
                id="arrival-date"
                type="date"
                value={settings.arrivalDate || ''}
                onChange={(e) => setDate('arrivalDate', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apartment">Apartemen</Label>
              <Input
                id="apartment"
                value={settings.apartment}
                onChange={(e) => update({ apartment: e.target.value })}
                placeholder="Contoh: Sanfrecce Yokota"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="floor">Lantai</Label>
              <Input
                id="floor"
                value={settings.floor || ''}
                onChange={(e) => update({ floor: e.target.value || null })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="first-payment">Pembayaran MEXT Pertama</Label>
              <Input
                id="first-payment"
                type="date"
                value={settings.firstMextPayment || ''}
                onChange={(e) => setDate('firstMextPayment', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scenario</CardTitle>
            <CardDescription>Memilih skenario menentukan nilai biaya yang dipakai.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="scenario">Skenario</Label>
              <select
                id="scenario"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={settings.scenario}
                onChange={(e) => update({ scenario: e.target.value as Scenario })}
              >
                {(Object.keys(SCENARIO_LABEL) as Scenario[]).map((s) => (
                  <option key={s} value={s}>
                    {SCENARIO_LABEL[s]}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tampilan</CardTitle>
            <CardDescription>Mata uang untuk menampilkan nilai di dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="display-currency">Mata Uang Tampilan</Label>
              <select
                id="display-currency"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                value={settings.displayCurrency}
                onChange={(e) => update({ displayCurrency: e.target.value as Currency })}
              >
                {currencyOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
