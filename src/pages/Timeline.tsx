import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Check } from 'lucide-react'

interface TimelineStep {
  label: string
  description?: string
}

const steps: TimelineStep[] = [
  { label: 'Kedatangan', description: 'Tiba di Jepang.' },
  { label: 'Kontrak Apartemen', description: 'Tanda tangan kontrak dan serah terima kunci.' },
  { label: 'Asuransi Kebakaran', description: 'Mengurus asuransi apartemen.' },
  { label: 'Orientasi', description: 'Program orientasi universitas.' },
  { label: 'Asuransi Siswa', description: 'Mendaftar asuransi mahasiswa.' },
  { label: 'Rekening Bank', description: 'Buka rekening bank di Jepang.' },
  { label: 'Kartu Residensi', description: 'Mengurus residence card.' },
  { label: 'Beasiswa MEXT', description: 'Pembayaran beasiswa pertama cair.' },
  { label: 'Budget Bulanan Normal', description: 'Mulai pola budget bulanan normal.' },
]

export default function TimelinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Timeline</h1>
        <p className="text-sm text-muted-foreground">Urutan proses dari kedatangan hingga beasiswa cair.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Checklist Proses</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="relative space-y-6 border-l pl-6">
            {steps.map((step, i) => (
              <li key={step.label} className="relative">
                <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full border bg-background">
                  <Check className="h-3.5 w-3.5 text-safe" />
                </span>
                <div className="text-sm">
                  <span className="font-medium">{i + 1}. {step.label}</span>
                  {step.description && (
                    <p className="text-muted-foreground">{step.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}
