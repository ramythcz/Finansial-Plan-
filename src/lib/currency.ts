import type { Currency, Money } from '@/lib/types'

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: '$',
  IDR: 'Rp',
  JPY: '¥',
}

export const CURRENCY_LABEL: Record<Currency, string> = {
  USD: 'USD',
  IDR: 'IDR',
  JPY: 'JPY',
}

export function formatAmount(amount: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOL[currency]
  const formatted = amount.toLocaleString('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === 'IDR' ? 0 : 2,
  })
  return `${symbol}${formatted}`
}

/**
 * Convert a Money value to a target currency using USD-anchored rates.
 * @param money source value
 * @param to target currency
 * @param rateUSD rate of USD per target currency (i.e. how much of `to` equals 1 USD)
 * @param rateJPY rate of JPY per target currency
 * @param rateIDR rate of IDR per target currency
 */
export function convertMoney(
  money: Money,
  to: Currency,
  rates: { USD: number; JPY: number; IDR: number },
): number {
  if (money.amount === 0) return 0
  // normalize source to target directly via anchor rates (all expressed per 1 unit of target)
  // rate['X'] = units of X equal to 1 USD. So 1 X = 1/rate[X] USD.
  const anchor = rates[money.currency]
  if (!anchor) return money.amount
  const amountInUSD = money.amount / anchor
  const target = rates[to]
  if (!target) return money.amount
  return amountInUSD * target
}

/**
 * Sum a list of Money values into a single target currency.
 */
export function sumMoney(values: Money[], to: Currency, rates: { USD: number; JPY: number; IDR: number }): number {
  return values.reduce((acc, m) => acc + convertMoney(m, to, rates), 0)
}
