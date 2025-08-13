

import { createLazyFileRoute } from '@tanstack/react-router'
import IncomesReportPage from '@/features/client/reports/incomes'

export const Route = createLazyFileRoute('/_authenticated/client/reports/incomes/')({
  component: IncomesReportPage,
})