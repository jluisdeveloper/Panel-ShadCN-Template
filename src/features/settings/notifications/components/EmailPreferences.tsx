/* eslint-disable @typescript-eslint/no-explicit-any */
// components/notifications/EmailPreferences.tsx
import {
  FormField,
  FormItem,
  FormLabel,
  FormDescription,
  FormControl,
} from "@/components/ui/form"
import { Switch } from "@/components/ui/switch"

interface Props {
  control: any
  disabled: boolean
}

export const EmailPreferences = ({ control, disabled }: Props) => {
  return (
    <div className="relative">
      <h3 className="mb-4 text-lg font-medium">Notificaciones por Correo Electrónico</h3>
      <div className="space-y-4">
        <FormField
          control={control}
          name="marketing_emails"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Promociones y Marketing</FormLabel>
                <FormDescription>
                  Recibir correos con ofertas y promociones de Foxy.
                </FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} disabled={disabled} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="communication_emails"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Actualizaciones del Sistema</FormLabel>
                <FormDescription>
                  Recibir correos sobre mejoras del sistema.
                </FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} disabled={disabled} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="social_emails"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Contenido en Redes</FormLabel>
                <FormDescription>
                  Recibir correos sobre contenido de Foxy y QWERTY.
                </FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} disabled={disabled} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="security_emails"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Seguridad</FormLabel>
                <FormDescription>
                  Recibir avisos de seguridad de la cuenta.
                </FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} disabled />
              </FormControl>
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
