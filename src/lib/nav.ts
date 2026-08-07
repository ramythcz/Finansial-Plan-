import {
  LayoutDashboard,
  Settings,
  RefreshCcw,
  Package,
  Wallet,
  ArrowLeftRight,
  ShoppingCart,
  RotateCcw,
  ShieldAlert,
  ListOrdered,
  StickyNote,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/', icon: LayoutDashboard },
  { title: 'Settings', href: '/settings', icon: Settings },
  { title: 'Kurs', href: '/exchange-rate', icon: RefreshCcw },
  { title: 'Biaya Awal', href: '/initial-cost', icon: Package },
  { title: 'Budget Bulanan', href: '/budget', icon: Wallet },
  { title: 'Cashflow', href: '/cashflow', icon: ArrowLeftRight },
  { title: 'Belanja', href: '/purchases', icon: ShoppingCart },
  { title: 'Refund', href: '/refunds', icon: RotateCcw },
  { title: 'Dana Darurat', href: '/emergency', icon: ShieldAlert },
  { title: 'Timeline', href: '/timeline', icon: ListOrdered },
  { title: 'Catatan', href: '/notes', icon: StickyNote },
]
