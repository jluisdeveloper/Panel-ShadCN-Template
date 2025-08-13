import { axiosInstance } from '@/lib/axiosInstance';
import { Income } from '../data/types';

export async function fetchIncomes(params?: { from?: string; to?: string }): Promise<Income[]> {
  const { data } = await axiosInstance.get<Income[]>(`/api/v1/clients/transactions/incomes`, {
    params,
  });
  return data;
}

export async function createIncome(income: Partial<Income>): Promise<Income> {
  const { data } = await axiosInstance.post<Income>('/api/v1/clients/transactions', income);
  return data;
}

export async function updateIncome(id: string, newData: Partial<Income>): Promise<Income> {
  // console.log("loool", newData);
  const { data } = await axiosInstance.patch<Income>(`/api/v1/clients/transactions/${id}`, newData);
  return data;
}

export async function deleteIncome(id: string): Promise<void> {
  await axiosInstance.delete(`/api/v1/clients/transactions/${id}`);
}
