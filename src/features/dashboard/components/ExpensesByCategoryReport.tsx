import { useExpensesByCategoryReport } from "../hooks/useReports"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { getCurrencySymbol } from "@/utils/getCurrencySymbol"

export function ExpensesByCategoryReport() {
  const { data, isLoading, isError } = useExpensesByCategoryReport()

  if (isLoading) {
    return <Skeleton className="h-48 w-full" />
  }

  if (isError || !data) {
    return <div className="text-red-500 text-sm">Error al cargar el reporte</div>
  }

  return (
    <div className="space-y-4">
      <div className="max-h-[280px] overflow-y-auto pr-2 space-y-4">
        {data.categories.map((cat) => (
          <div key={cat.category_id} className='flex items-center gap-4'>
            <Avatar className='h-9 w-9'>
              <AvatarFallback>
                {cat.category_name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className='flex flex-1 flex-wrap items-center justify-between'>
              <p className='text-sm font-medium'>{cat.category_name}</p>
              <div className='text-sm font-medium text-muted-foreground'>
                {getCurrencySymbol()} {cat.total.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 text-xs text-muted-foreground border-t">
        Total gastos del mes: <strong>{getCurrencySymbol()} {data.total_expenses.toFixed(2)}</strong>
      </div>
    </div>
  )
}
