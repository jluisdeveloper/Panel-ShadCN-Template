import { useTotalExpenses } from "../../hooks/useReports"
import { TotalAmountCard } from "./TotalAmountCard"

export const TotalExpensesCard = () => {
  const { data, isLoading, isError } = useTotalExpenses()
  return (
    <TotalAmountCard
      label='Gastos'
      total={data?.total ?? 0}
      variationPercent={data?.variation_percent ?? 0}
      isLoading={isLoading}
      isError={isError}
    />
  )
}