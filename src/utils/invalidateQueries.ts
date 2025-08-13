import { QueryClient } from "@tanstack/react-query"

export const invalidateQueries = (queryClient: QueryClient) => {
  queryClient.invalidateQueries({ queryKey: ["total-expenses"] })
  queryClient.invalidateQueries({ queryKey: ["total-incomes"] })
  queryClient.invalidateQueries({ queryKey: ["expenses-by-category"] })
  queryClient.invalidateQueries({ queryKey: ["weekly-report"] })
}