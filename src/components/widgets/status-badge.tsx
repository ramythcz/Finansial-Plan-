import { Badge } from '@/components/ui/badge'
import type { FundStatus } from '@/hooks/useDashboardData'

const labels: Record<FundStatus, string> = {
  safe: '🟢 Aman',
  moderate: '🟡 Sedang',
  critical: '🔴 Kritis',
}

export function StatusBadge({ status }: { status: FundStatus }) {
  return (
    <Badge variant={status} className="gap-1">
      {labels[status]}
    </Badge>
  )
}
