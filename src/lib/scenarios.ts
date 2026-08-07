import type { Scenario } from '@/lib/types'

export const SCENARIO_LABEL: Record<Scenario, string> = {
  best: 'Best Case',
  realistic: 'Realistic',
  worst: 'Worst Case',
}

export const SCENARIOS: Scenario[] = ['best', 'realistic', 'worst']
