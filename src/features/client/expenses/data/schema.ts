import { z } from 'zod'

export const expenseSchema = z.object({
  id: z.string().uuid(),
  client_id: z.string().uuid(),
  category_id: z.string().uuid(),
  category_name: z.string(),
  amount: z.coerce.number(),
  description: z.string(),
  transaction_date: z.string(),
  transaction_time: z.string(), // formato ISO con hora
  transaction_type: z.enum(['income', 'expense']),
  created_at: z.string(),
  updated_at: z.string(),
})

export type Expense = z.infer<typeof expenseSchema>