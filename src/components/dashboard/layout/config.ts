import type { NavItemConfig } from '@/types/nav';
import { paths } from '@/paths';

export const navItems = [
  { key: 'overview', title: 'Overview', href: paths.dashboard.overview, icon: 'chart-pie' },
  { 
    key: 'payments', 
    title: 'Payments', 
    icon: 'plugs-connected',
    items: [
      { 
        key: 'enter_payments', 
        title: 'Enter Payment', 
        href: paths.dashboard.payments.enter_payments, 
        icon: 'money-insert' 
      },
      { 
        key: 'payment_history', 
        title: 'Payment History', 
        href: paths.dashboard.payments.payment_history, 
        icon: 'history' 
      },
    ]
  },
  { key: 'taxes_tracker', title: 'Taxes Tracker', href: paths.dashboard.taxes_tracker, icon: 'gear-six' },
  { 
    key: 'fire-maint', 
    title: 'FIRE Maintenance', 
    icon: 'plugs-connected', 
    items: [
      // { 
      //   key: 'taxable_income', 
      //   title: 'Taxable Income Tracking', 
      //   href: paths.dashboard.payments.taxable_income, 
      //   icon: 'money-insert' 
      // },
    ]
  },
  // { key: 'customers', title: 'Customers', href: paths.dashboard.customers, icon: 'users' },
  // { key: 'integrations', title: 'Integrations', href: paths.dashboard.integrations, icon: 'plugs-connected' },
  { key: 'settings', title: 'Settings', href: paths.dashboard.settings, icon: 'gear-six' },
  { key: 'account', title: 'Account', href: paths.dashboard.account, icon: 'user' },
] satisfies NavItemConfig[];