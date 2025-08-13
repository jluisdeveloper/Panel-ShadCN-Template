/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { useWeeklyReport } from "../hooks/useReports"
import { Skeleton } from "@/components/ui/skeleton"

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip bg-[#0c0a09] p-3 text-white rounded-lg shadow-lg text-sm space-y-1">
        <p className="font-semibold">📊 {label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} className="capitalize">
            {entry.name}: <strong>S/. {entry.value.toFixed(2)}</strong>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function WeeklyComparisonChart() {
  const { data, isLoading, isError } = useWeeklyReport()

  if (isLoading) return <Skeleton className="w-full h-[350px]" />
  if (isError || !data) return <div className="text-red-500 text-sm">Error al cargar gráfico</div>

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart
        data={data}
        margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
        
      >
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Bar
          dataKey="total_expense"
          name="Gastos"
          fill="#f87171" // rojo pastel
          activeBar={<Rectangle fill="#f87171" stroke="#f87171" />}
        />
        <Bar
          dataKey="total_income"
          name="Ingresos"
          fill="#4ade80" // verde pastel
          activeBar={<Rectangle fill="#4ade80" stroke="#4ade80" />}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
