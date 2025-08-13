// import { createLazyFileRoute } from '@tanstack/react-router'

// export const Route = createLazyFileRoute('/_authenticated/client/expenses/')({
//   component: () => import('@/features/client/expenses').then((mod) => mod.default),
// })

import { createLazyFileRoute } from '@tanstack/react-router'
import TransactionsPage from '@/features/client/expenses'

export const Route = createLazyFileRoute('/_authenticated/client/expenses/')({
  component: TransactionsPage,
})