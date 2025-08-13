/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { z } from "zod";
import { format, parseISO } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateExpense, useUpdateExpense } from "../../hooks/useExpenses";
import { axiosInstance } from "@/lib/axiosInstance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCurrencySymbol } from "@/utils/getCurrencySymbol";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";

// 👇 define el tipo de transacción
export interface TransactionRow {
  id: string;
  description: string;
  amount: number;
  transaction_type: "expense" | "income";
  transaction_date: string;
  transaction_time: string;
  category_id: string;
}

// 👇 define las props que acepta el componente
interface ExpenseMutateDrawerProps {
  open: boolean;
  onOpenChange: () => void;
  currentRow?: TransactionRow | null;
}

const formSchema = z.object({
  description: z.string().min(1, "La descripción es obligatoria."),
  amount: z.coerce.number().min(0.01, "El monto debe ser mayor a 0."),
  transaction_type: z.enum(["income", "expense"]),
  transaction_date: z.string(),
  transaction_time: z.string(),
  category_id: z.string().uuid({ message: "Selecciona una categoría válida." }),
});

type IncomeForm = z.infer<typeof formSchema>;

export function ExpenseMutateDrawer({
  open,
  onOpenChange,
  currentRow,
}: ExpenseMutateDrawerProps) {
  const isUpdate = Boolean(currentRow);

  const form = useForm<IncomeForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      amount: 0,
      transaction_type: "expense",
      transaction_date: new Date().toISOString().substring(0, 10),
      transaction_time: "12:00",
      category_id: "",
    },
  });

  const createMutation = useCreateExpense();
  const updateMutation = useUpdateExpense();

  useEffect(() => {
    if (open && currentRow) {
      const timeOnly = format(parseISO(currentRow.transaction_time), "HH:mm");
      form.reset({
        description: currentRow.description,
        amount: currentRow.amount,
        transaction_type: currentRow.transaction_type,
        transaction_date: currentRow.transaction_date,
        transaction_time: timeOnly,
        category_id: currentRow.category_id,
      });
    }

    if (open && !currentRow) {
      form.reset({
        description: "",
        amount: 0,
        transaction_type: "expense",
        transaction_date: new Date().toISOString().substring(0, 10),
        transaction_time: "12:00",
        category_id: "",
      });
    }
  }, [open, currentRow]);

  const { data: categories = [], isLoading: loadingCategories } = useQuery({
    queryKey: ["categories", "expenses"],
    queryFn: async () => {
      const res = await axiosInstance.get(
        "/api/v1/general/categories/expenses"
      );
      return res.data;
    },
    staleTime: 0,
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader className="text-left">
          <SheetTitle>{isUpdate ? "Editar" : "Registrar"} Gasto</SheetTitle>
          <SheetDescription>
            {isUpdate
              ? "Edita los datos del Gasto seleccionado."
              : "Registra un nuevo Gasto llenando los campos requeridos."}
          </SheetDescription>
        </SheetHeader>

        <Form {...form}>
          <form id="expense-form" className="flex-1 space-y-5">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej. Pago de servicios médicos"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Monto ({getCurrencySymbol()})</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="transaction_date"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Fecha</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="transaction_time"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Hora</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="category_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categoría</FormLabel>
                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={loadingCategories}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((group: any) => (
                          <React.Fragment key={group.id}>
                            <SelectSeparator />
                            <SelectGroup>
                              <SelectLabel className="text-primary">
                                {group.name}
                              </SelectLabel>
                              {group.categories.map((category: any) => (
                                <SelectItem
                                  key={category.id}
                                  value={category.id}
                                >
                                  {category.name}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </React.Fragment>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>

        <SheetFooter className="gap-2">
          <SheetClose asChild>
            <Button variant="outline">Cerrar</Button>
          </SheetClose>
          <Button
            onClick={form.handleSubmit((values) => {
              const payload = {
                ...values,
                transaction_datetime: `${values.transaction_date}T${values.transaction_time}`,
              };

              if (isUpdate && currentRow?.id) {
                updateMutation.mutate(
                  { id: currentRow.id, newData: payload },
                  {
                    onSuccess: () => {
                      onOpenChange();
                    },
                  }
                );
              } else {
                createMutation.mutate(payload, {
                  onSuccess: () => {
                    onOpenChange();
                  },
                });
              }
            })}
          >
            Guardar
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
