export const paths = {
  home: '/',
  auth: { signIn: '/auth/sign-in', signUp: '/auth/sign-up', resetPassword: '/auth/reset-password' },
  dashboard: {
    overview: '/dashboard',
    enter_payments: '/dashboard/enter-payments',
    payment_history: '/dashboard/payment-history',
    account: '/dashboard/account',
    customers: '/dashboard/customers',
    contributions: '/dashboard/contributions',
    integrations: '/dashboard/integrations',
    settings: '/dashboard/settings',
  },
  errors: { notFound: '/errors/not-found' },
} as const;
