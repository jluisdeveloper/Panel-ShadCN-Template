export interface TotalReportResponse {
  total: number
  previous_total: number
  variation_percent: number
}

export interface ExpenseByCategory {
  category_id: string
  category_name: string
  total: number
}

export interface ExpensesByCategoryReportResponse {
  total_expenses: number
  categories: ExpenseByCategory[]
}

export interface WeeklyReportItem {
  name: string
  total_expense: number
  total_income: number
}