import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckIcon } from "@radix-ui/react-icons";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { axiosInstance } from "@/lib/axiosInstance";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/stores/authStore";
import { format, addMonths } from "date-fns";
import { es } from "date-fns/locale";

type Membership = {
  id: string;
  name: string;
  code: string;
  dollar_price: string;
  pen_price: string;
  description_items: string[];
};

export function AccountForm() {
  const { membership_data, currency } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  const { data: memberships, isLoading, isError } = useQuery<Membership[]>({
    queryKey: ["memberships"],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/v1/general/memberships");
      return res.data;
    },
  });

  useEffect(() => {
    if (membership_data?.id) {
      setSelectedPlan(membership_data.id);
    }
  }, [membership_data?.id]);

  const formatPrice = (plan: Membership): string =>
    currency?.slug === "PEN"
      ? `${currency.symbol} ${Number(plan.pen_price).toFixed(2)}`
      : `${currency?.symbol} ${Number(plan.dollar_price).toFixed(2)}`;

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="w-full h-[425px] rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError || !memberships) {
    return <p className="text-destructive">Error al cargar los planes.</p>;
  }

  const today = new Date();
  const expiration = addMonths(today, 1);

  const formattedToday = format(today, "d 'de' MMMM 'de' yyyy", { locale: es });
  const formattedExpiration = format(expiration, "d 'de' MMMM 'de' yyyy", {
    locale: es,
  });

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <small className="font-semibold text-sm">
            Actualmente tienes la membresía:
          </small>
          <small className="font-semibold text-sm text-primary">
            {membership_data?.name || "Sin Asignar"}
          </small>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <small className="font-semibold text-sm">Fecha de Activación:</small>
          <small className="font-semibold text-sm text-primary">
            {formattedToday}
          </small>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <small className="font-semibold text-sm">Fecha de Expiración:</small>
          <small className="font-semibold text-sm text-primary">
            {formattedExpiration}
          </small>
        </div>
      </div>

      <RadioGroup
        name="plan"
        value={selectedPlan}
        onValueChange={(value) => setSelectedPlan(value)}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2"
      >
        {memberships.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <Label key={plan.id} htmlFor={plan.id} className="cursor-pointer">
              <Card
                className={cn(
                  "relative min-h-[425px] w-full transition-all border-2",
                  isSelected
                    ? "border-primary ring-2 ring-primary"
                    : "border-muted"
                )}
              >
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription className="text-primary font-bold text-2xl">
                    {formatPrice(plan)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {plan.description_items.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <CheckIcon className="mr-2 h-4 w-4 text-green-600" />
                      {feature}
                    </div>
                  ))}
                  {isSelected && (
                    <Button variant="outline" className="mt-4 w-full" disabled>
                      Plan actual
                    </Button>
                  )}
                </CardContent>

                <RadioGroupItem
                  value={plan.id}
                  id={plan.id}
                  className="absolute top-4 right-4 peer sr-only"
                />
              </Card>
            </Label>
          );
        })}
      </RadioGroup>
    </div>
  );
}