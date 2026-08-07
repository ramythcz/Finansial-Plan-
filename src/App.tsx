import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/layout'
import { PlaceholderPage } from '@/components/placeholder-page'
import { PageLoader } from '@/components/page-loader'
import { ErrorBoundary } from '@/components/error-boundary'

const DashboardPage = lazy(() => import('@/pages/Dashboard'))
const SettingsPage = lazy(() => import('@/pages/Settings'))
const ExchangeRatePage = lazy(() => import('@/pages/ExchangeRate'))
const InitialCostPage = lazy(() => import('@/pages/InitialCost'))
const MonthlyBudgetPage = lazy(() => import('@/pages/MonthlyBudget'))
const CashflowPage = lazy(() => import('@/pages/Cashflow'))
const PurchasesPage = lazy(() => import('@/pages/Purchases'))
const RefundsPage = lazy(() => import('@/pages/Refunds'))
const EmergencyFundPage = lazy(() => import('@/pages/EmergencyFund'))
const TimelinePage = lazy(() => import('@/pages/Timeline'))
const NotesPage = lazy(() => import('@/pages/Notes'))

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/exchange-rate" element={<ExchangeRatePage />} />
          <Route path="/initial-cost" element={<InitialCostPage />} />
          <Route path="/budget" element={<MonthlyBudgetPage />} />
          <Route path="/cashflow" element={<CashflowPage />} />
          <Route path="/purchases" element={<PurchasesPage />} />
          <Route path="/refunds" element={<RefundsPage />} />
          <Route path="/emergency" element={<EmergencyFundPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route
            path="*"
            element={<PlaceholderPage title="Tidak Ditemukan" description="Halaman tidak ada." />}
          />
        </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
