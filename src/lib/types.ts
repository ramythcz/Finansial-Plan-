export type Currency = 'USD' | 'IDR' | 'JPY'
export type Scenario = 'best' | 'realistic' | 'worst'

export interface Money {
  amount: number
  currency: Currency
}

export type InitialCostCategory = 'Apartment' | 'University' | 'Living'

export interface InitialCostItem {
  id: string
  category: InitialCostCategory
  item: string
  mandatory: boolean
  costs: Record<Scenario, Money>
  actual?: Money
}

export interface MonthlyBudgetItem {
  id: string
  item: string
  budget: Money
  actual: Money
}

export type PurchasePriority = 'high' | 'medium' | 'low'

export interface PurchaseItem {
  id: string
  item: string
  priority: PurchasePriority
  bought: boolean
  cost?: Money
}

export interface RefundItem {
  id: string
  item: string
  amount: Money
  refundable: boolean
  returned: boolean
}

export type NoteCategory = 'Apartment' | 'University' | 'Tutor' | 'Checklist' | 'Other'

export interface Note {
  id: string
  category: NoteCategory
  content: string
  updatedAt: string
}

export interface CashflowEntry {
  id: string
  month: string
  income: Money[]
  expenses: Money[]
}

export interface ExchangeRateState {
  base: string
  rates: Record<string, number>
  updatedAt: string | null
  manualOverrides: Partial<Record<string, number>>
}

export interface Settings {
  personalFund: Money
  parentSupport: Money
  emergencyTarget: Money
  arrivalDate: string | null
  apartment: string
  floor: string | null
  firstMextPayment: string | null
  scenario: Scenario
  displayCurrency: Currency
  version?: number
}
