import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getCurrencySymbol } from "@/utils/getCurrencySymbol"

interface Props {
  label: string
  icon?: React.ReactNode
  isLoading: boolean
  isError: boolean
  total: number
  variationPercent: number
}

export const TotalAmountCard = ({
  label,
  icon,
  isLoading,
  isError,
  total,
  variationPercent,
}: Props) => {
  const isPositive = variationPercent >= 0
  const formattedVariation = `${isPositive ? "+" : "-"}${Math.abs(variationPercent).toFixed(1)}%`

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <CardTitle className='text-sm font-medium'>{label}</CardTitle>
        {icon ?? (
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            className='h-4 w-4 text-muted-foreground'
          >
            <path d='M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' />
          </svg>
        )}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className='h-6 w-32' />
        ) : isError ? (
          <div className='text-sm text-red-500'>Error al cargar :'v</div>
        ) : (
          <>
            <div className='text-2xl font-bold'>{getCurrencySymbol()} {total.toFixed(2)}</div>
            <p className={`text-xs ${isPositive ? "text-green-600" : "text-red-600"}`}>
              {formattedVariation} respecto al mes pasado
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}