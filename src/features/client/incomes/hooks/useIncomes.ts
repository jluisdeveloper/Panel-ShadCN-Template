import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateQueries } from '@/utils/invalidateQueries';
import { toast } from "@/hooks/use-toast";
import {
  fetchIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
} from '../services/incomesService';
import { Income } from '../data/types';
import { format } from "date-fns";

// 1. Hook para listar incomes (GET)
export function useIncomesList(range?: { from?: Date; to?: Date }) {
  // const queryKey = ['incomes', range?.from?.toISOString(), range?.to?.toISOString()];
  return useQuery<Income[], Error>({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ['incomes', range?.from?.toISOString(), range?.to?.toISOString()],
    queryFn: () =>
      fetchIncomes({
        from: range?.from ? format(range.from, 'yyyy-MM-dd') : undefined,
        to: range?.to ? format(range.to, 'yyyy-MM-dd') : undefined,
      }),
  });
}

// 2. Hook para crear incomes (POST)
export function useCreateIncome() {
  const queryClient = useQueryClient();
  return useMutation<Income, Error, Partial<Income>>({
    mutationFn: createIncome,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] });
      invalidateQueries(queryClient)
      toast({ title: "Ingreso registrado con éxito" });
    },
    onError: () => {
      toast({
        title: "Error al registrar el ingreso",
        variant: "destructive",
      });
    },
  });
}

// 3. Hook para actualizar incomes (PUT)
export function useUpdateIncome() {
  const queryClient = useQueryClient();

  return useMutation<Income, Error, { id: string; newData: Partial<Income> }>({
    mutationFn: async ({ id, newData }) => {
      return updateIncome(id, newData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] });
      invalidateQueries(queryClient)
      toast({ title: "Ingreso actualizado con éxito" });
    },
    onError: () => {
      toast({
        title: "Error al actualizar el ingreso",
        variant: "destructive",
      });
    },
  });
}

// 4. Hook para eliminar incomes (DELETE)
export function useDeleteIncome() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, { id: string }>({
    mutationFn: async ({ id }) => deleteIncome(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] });
      invalidateQueries(queryClient)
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