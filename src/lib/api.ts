const BASE_URL = 'https://api.frankfurter.dev/v1'

export interface FrankfurterResponse {
  base: string
  date: string
  rates: Record<string, number>
}

/**
 * Fetch live exchange rates anchored to USD.
 * Returns rates per 1 USD (i.e. how much of each currency equals 1 USD).
 */
export async function fetchRates(): Promise<{ base: string; rates: Record<string, number> }> {
  const res = await fetch(`${BASE_URL}/latest?base=USD&symbols=JPY,IDR`, {
    signal: AbortSignal.timeout(10000),
  })
  if (!res.ok) {
    throw new Error(`Exchange rate request failed: ${res.status}`)
  }
  const data = (await res.json()) as FrankfurterResponse
  return { base: data.base, rates: data.rates }
}
