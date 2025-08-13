import { useQuery } from "@tanstack/react-query"
import { getTotalIncomes, getTotalExpenses, getExpensesByCategoryReport, getWeeklyReport } from "../services/reportService"

const defaultOptions = {
  refetchOnMount: true,
  refetchOnWindowFocus: false,
  staleTime: 0,
}

export const useTotalIncomes = () => {
  return useQuery({
    queryKey: ["total-incomes"],
    queryFn: getTotalIncomes,
    ...defaultOptions,
  })
}

export const useTotalExpenses = () => {
  return useQuery({
    queryKey: ["total-expenses"],
    queryFn: getTotalExpenses,
    ...defaultOptions,
  })
}


export const useExpensesByCategoryReport = () => {
  return useQuery({
    queryKey: ["expenses-by-category"],
    queryFn: getExpensesByCategoryReport,
    ...defaultOptions,
  })
}

export const useWeeklyReport = () => {
  return useQuery({
    queryKey: ["weekly-report"],
    queryFn: getWeeklyReport,
    ...defaultOptions,
  })
}