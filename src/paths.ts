export const paths = {
  home: '/',
  auth: { signIn: '/auth/sign-in', signUp: '/auth/sign-up', resetPassword: '/auth/reset-password' },
  dashboard: {
    overview: '/dashboard',
    payments: {
      enter_payments: '/dashboard/payments/enter-payments',
      payment_history: '/dashboard/payments/payment-history',
    },
    taxes_tracker: '/dashboard/taxes-tracker',
    fire_maint: {
      taxable_income: '/dashboard/taxable_income'
    },
    account: '/dashboard/account',
    // customers: '/dashboard/customers',
    // contributions: '/dashboard/contributions',
    // integrations: '/dashboard/integrations',
    settings: '/dashboard/settings',
  },
  errors: { notFound: '/errors/not-found' },
} as const;