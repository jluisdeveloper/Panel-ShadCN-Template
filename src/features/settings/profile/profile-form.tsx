/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axiosInstance";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const profileFormSchema = z.object({
  first_name: z.string().min(1, "Nombre es requerido"),
  last_name: z.string().min(1, "Apellido es requerido"),
  document_number: z.string().min(8, "Debe tener al menos 8 caracteres"),
  phone: z.string().min(9, "Debe tener al menos 9 dígitos"),
  currency_id: z.string().uuid("Moneda inválida"),
  country: z.string().optional(),
  country_code: z.string().optional(),
  department: z.string().optional(),
  district: z.string().optional(),
  document_type: z.string().optional(),
  email: z.string().email("Correo inválido").optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const getDefaultProfileValues = (): Partial<ProfileFormValues> => {
  try {
    const stored = localStorage.getItem("auth");
    if (!stored) return {};

    const parsed = JSON.parse(stored);
    const roleable_data = parsed?.roleable_data;

    return {
      first_name: roleable_data?.first_name ?? "",
      last_name: roleable_data?.last_name ?? "",
      document_number: roleable_data?.document_number ?? "",
      phone: roleable_data?.phone ?? "",
      currency_id: roleable_data?.currency_id ?? "",
      country: roleable_data?.country ?? "",
      country_code: roleable_data?.country_code ?? "",
      department: roleable_data?.department ?? "",
      document_type: roleable_data?.document_type ?? "",
      district: roleable_data?.district ?? "",
      email: roleable_data?.email ?? "",
    };
  } catch (error) {
    console.error("Error al obtener datos del localStorage:", error);
    return {};
  }
};

export default function ProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: getDefaultProfileValues(),
    mode: "onChange",
  });

  const { data: currencies = [] } = useQuery({
    queryKey: ["currencies"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/v1/general/currencies");
      return res.data;
    },
  });

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "Datos enviados:",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4 text-white">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="first_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombres</FormLabel>
              <FormControl>
                <Input placeholder="Ingresa tu nombre" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="last_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Apellidos</FormLabel>
              <FormControl>
                <Input placeholder="Ingresa tu apellido" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="document_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Número de documento</FormLabel>
              <FormControl>
                <Input placeholder="DNI o RUC" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pais</FormLabel>
              <FormControl>
                <Input placeholder="Pais" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="department"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departamento o Region</FormLabel>
              <FormControl>
                <Input placeholder="Region" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="district"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Distrito o Ciudad</FormLabel>
              <FormControl>
                <Input placeholder="Distrito" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teléfono/WhatsApp</FormLabel>
              <FormControl>
                <Input placeholder="Celular" {...field} disabled />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Correo electrónico</FormLabel>
              <FormControl>
                <Input placeholder="ejemplo@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="currency_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Moneda</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una moneda" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {currencies.map((currency: any) => (
                    <SelectItem key={currency.id} value={currency.id}>
                      {currency.name} ({currency.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Actualizar perfil</Button>
      </form>
    </Form>
  );
}
