/* eslint-disable @typescript-eslint/no-explicit-any */
// components/notifications/WhatsappPreferences.tsx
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

export const WhatsappPreferences = ({ control, disabled }: Props) => {
  return (
    <div className="relative">
      <h3 className="mb-4 text-lg font-medium">Notificaciones por WhatsApp</h3>
      <div className="space-y-4">
        <FormField
          control={control}
          name="marketing_whatsapp"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Promociones y Marketing</FormLabel>
                <FormDescription>
                  Recibir mensajes con ofertas y promociones.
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
          name="communication_whatsapp"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Actualizaciones del Sistema</FormLabel>
                <FormDescription>
                  Recibir novedades del sistema por WhatsApp.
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
          name="social_whatsapp"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Contenido en Redes</FormLabel>
                <FormDescription>
                  Recibir contenido de redes vía WhatsApp.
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
          name="security_whatsapp"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Seguridad</FormLabel>
                <FormDescription>
                  Recibir alertas de seguridad por WhatsApp.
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
