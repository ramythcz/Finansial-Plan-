import { useMemo } from 'react'
import { useSettingsStore } from '@/store/settingsStore'
import { useExchangeRateStore } from '@/store/exchangeRateStore'
import { useInitialCostStore } from '@/store/initialCostStore'
import { useBudgetStore } from '@/store/budgetStore'
import { useRefundStore } from '@/store/refundStore'
import type { Currency } from '@/lib/types'
import { convertMoney } from '@/lib/currency'

export type FundStatus = 'safe' | 'moderate' | 'critical'

export interface DashboardData {
  rates: { USD: number; JPY: number; IDR: number }
  displayCurrency: Currency
  totalFund: number
  initialCost: number
  remainingBudget: number
  monthlyBudget: number
  monthlyActual: number
  monthlySaving: number
  savingRate: number
  status: FundStatus
  emergencyTarget: number
}

export function useDashboardData(): DashboardData {
  const { settings } = useSettingsStore()
  const exchange = useExchangeRateStore()
  const { items: initialItems } = useInitialCostStore()
  const { items: budgetItems } = useBudgetStore()
  const { items: refundItems } = useRefundStore()

  return useMemo(() => {
    const currency = settings.displayCurrency
    const jpy = exchange.effectiveRate('JPY') ?? 0
    const idr = exchange.effectiveRate('IDR') ?? 0
    const rates = { USD: 1, JPY: jpy, IDR: idr }
    // eslint-disable-next-line react-hooks/exhaustive-deps

    const convert = (amount: number, from: Currency) => {
      const anchor = rates[from]
      if (!anchor || amount === 0) return 0
      return (amount / anchor) * rates[currency]
    }

    const personalFund = convertMoney(settings.personalFund, currency, rates)
    const parentSupport = convertMoney(settings.parentSupport, currency, rates)
    const totalFund = personalFund + parentSupport

    const initialCost = initialItems.reduce((acc, item) => {
      const cost = item.costs[settings.scenario]
      return acc + convert(cost.amount, cost.currency)
    }, 0)

    const refundable = refundItems.reduce(
      (acc, item) => acc + convert(item.amount.amount, item.amount.currency),
      0,
    )

    const remainingBudget = totalFund - initialCost + refundable

    const monthlyBudget = budgetItems.reduce(
      (acc, item) => acc + convert(item.budget.amount, item.budget.currency),
      0,
    )
    const monthlyActual = budgetItems.reduce(
      (acc, item) => acc + convert(item.actual.amount, item.actual.currency),
      0,
    )
    const monthlySaving = monthlyBudget - monthlyActual
    const savingRate = monthlyBudget > 0 ? (monthlySaving / monthlyBudget) * 100 : 0

    const emergencyTarget = convertMoney(settings.emergencyTarget, currency, rates)

    let status: FundStatus = 'critical'
    if (remainingBudget > 70000) status = 'safe'
    else if (remainingBudget >= 30000) status = 'moderate'

    return {
      rates,
      displayCurrency: currency,
      totalFund,
      initialCost,
      remainingBudget,
      monthlyBudget,
      monthlyActual,
      monthlySaving,
      savingRate,
      status,
      emergencyTarget,
    }
    }, [
    settings,
    exchange.rates,
    exchange.manualOverrides,
    initialItems,
    budgetItems,
    refundItems,
  ])
}
