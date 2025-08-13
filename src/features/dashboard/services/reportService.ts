/* eslint-disable @typescript-eslint/no-explicit-any */
import { axiosInstance } from "@/lib/axiosInstance"
import { TotalReportResponse, ExpensesByCategoryReportResponse, WeeklyReportItem } from "../types/report"

const parseReportResponse = (response: any): TotalReportResponse => ({
  total: Number(response.total_expenses ?? response.total_incomes ?? 0),
  previous_total: Number(response.previous_month_expenses ?? response.previous_month_incomes ?? 0),
  variation_percent: Number(response.variation_percent ?? 0),
})

export const getTotalIncomes = async (): Promise<TotalReportResponse> => {
  const response = await axiosInstance.get("/api/v1/clients/reports/total_incomes")
  return parseReportResponse(response.data)
}

export const getTotalExpenses = async (): Promise<TotalReportResponse> => {
  const response = await axiosInstance.get("/api/v1/clients/reports/total_expenses")
  return parseReportResponse(response.data)
}

export const getExpensesByCategoryReport = async (): Promise<ExpensesByCategoryReportResponse> => {
  const response = await axiosInstance.get("/api/v1/clients/reports/expenses_by_category_report")
  return {
    total_expenses: Number(response.data.total_expenses ?? 0),
    categories: response.data.categories.map((cat: any) => ({
      category_id: cat.category_id,
      category_name: cat.category_name,
      total: Number(cat.total),
    })),
  }
}

export const getWeeklyReport = async (): Promise<WeeklyReportItem[]> => {
  const response = await axiosInstance.get("/api/v1/clients/reports/weekly_report")
  return response.data.map((item: any) => ({
    name: item.name,
    total_expense: Number(item.total_expense),
    total_income: Number(item.total_income),
  }))
}