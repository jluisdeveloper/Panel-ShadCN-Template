import { axiosInstance } from '@/lib/axiosInstance';
import { Expense } from '../data/types';

export async function fetchExpenses(params?: { from?: string; to?: string }): Promise<Expense[]> {
  const { data } = await axiosInstance.get<Expense[]>(`/api/v1/clients/transactions/expenses`, {
    params,
  });
  return data;
}

export async function createExpense(expense: Partial<Expense>): Promise<Expense> {
  const { data } = await axiosInstance.post<Expense>('/api/v1/clients/transactions', expense);
  return data;
}

export async function updateExpense(id: string, newData: Partial<Expense>): Promise<Expense> {
  const { data } = await axiosInstance.patch<Expense>(`/api/v1/clients/transactions/${id}`, newData);
  return data;
}

export async function deleteExpense(id: string): Promise<void> {
  await axiosInstance.delete(`/api/v1/clients/transactions/${id}`);
}
