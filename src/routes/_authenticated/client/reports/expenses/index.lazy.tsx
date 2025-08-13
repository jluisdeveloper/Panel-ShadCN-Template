

import { createLazyFileRoute } from '@tanstack/react-router'
import ExpensesReportPage from '@/features/client/reports/expenses'

export const Route = createLazyFileRoute('/_authenticated/client/reports/expenses/')({
  component: ExpensesReportPage,
})