import { createLazyFileRoute } from '@tanstack/react-router'
import Incomes from '@/features/client/incomes'

export const Route = createLazyFileRoute('/_authenticated/client/incomes/')({
  component: Incomes,
})