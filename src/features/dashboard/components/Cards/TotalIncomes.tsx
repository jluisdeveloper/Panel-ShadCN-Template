import { useTotalIncomes } from "../../hooks/useReports"
import { TotalAmountCard } from "./TotalAmountCard"

export const TotalIncomesCard = () => {
  const { data, isLoading, isError } = useTotalIncomes()
  return (
    <TotalAmountCard
      label='Ingresos'
      total={data?.total ?? 0}
      variationPercent={data?.variation_percent ?? 0}
      isLoading={isLoading}
      isError={isError}
    />
  )
}