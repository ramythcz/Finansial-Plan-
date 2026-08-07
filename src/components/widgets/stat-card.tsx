import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  sub?: string
  tone?: 'default' | 'positive' | 'negative' | 'warning'
}

const toneClasses: Record<NonNullable<StatCardProps['tone']>, string> = {
  default: '',
  positive: 'text-safe',
  negative: 'text-critical',
  warning: 'text-moderate',
}

export function StatCard({ label, value, sub, tone = 'default' }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={cn('mt-1 text-2xl font-bold tracking-tight', toneClasses[tone])}>{value}</p>
        {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
      </CardContent>
    </Card>
  )
}
