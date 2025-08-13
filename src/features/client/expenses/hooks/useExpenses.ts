import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from "@/hooks/use-toast";
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from '../services/expensesService';
import { Expense } from '../data/types';
import { format } from "date-fns";

// 1. Hook para listar expenses (GET)
export function useExpensesList(range?: { from?: Date; to?: Date }) {
  // const queryKey = ['expenses', range?.from?.toISOString(), range?.to?.toISOString()];
  return useQuery<Expense[], Error>({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ['expenses', range?.from?.toISOString(), range?.to?.toISOString()],
    queryFn: () =>
      fetchExpenses({
        from: range?.from ? format(range.from, 'yyyy-MM-dd') : undefined,
        to: range?.to ? format(range.to, 'yyyy-MM-dd') : undefined,
      }),
  });
}

// 2. Hook para crear expenses (POST)
export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation<Expense, Error, Partial<Expense>>({
    mutationFn: createExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast({ title: "Gasto registrado con éxito" });
    },
    onError: () => {
      toast({
        title: "Error al registrar el gasto",
        variant: "destructive",
      });
    },
  });
}

// 3. Hook para actualizar expenses (PUT)
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation<Expense, Error, { id: string; newData: Partial<Expense> }>({
    mutationFn: async ({ id, newData }) => {
      return updateExpense(id, newData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      toast({ title: "Gasto actualizado con éxito" });
    },
    onError: () => {
      toast({
        title: "Error al actualizar el gasto",
        variant: "destructive",
      });
    },
  });
}

// 4. Hook para eliminar expenses (DELETE)
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { id: string }>({
    mutationFn: async ({ id }) => deleteExpense(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      toast({ title: "Ingreso eliminado con éxito" });
    },
    onError: () => {
      toast({
        title: "Error al eliminar transacción",
        variant: "destructive",
      });
    },
  });
}