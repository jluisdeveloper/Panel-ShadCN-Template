import { useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

import { EmailPreferences } from './components/EmailPreferences'
import { WhatsappPreferences } from './components/WhatsappPreferences'
import { AgreementSection } from './components/AgreementSection'

const notificationsFormSchema = z.object({
  type: z.enum(['all', 'mentions', 'improvements', 'none']),
  mobile: z.boolean().default(false),

  // Email preferences
  communication_emails: z.boolean().default(false),
  social_emails: z.boolean().default(false),
  marketing_emails: z.boolean().default(false),
  security_emails: z.boolean(),

  // WhatsApp preferences
  communication_whatsapp: z.boolean().default(false),
  social_whatsapp: z.boolean().default(false),
  marketing_whatsapp: z.boolean().default(false),
  security_whatsapp: z.boolean(),
})

type NotificationsFormValues = z.infer<typeof notificationsFormSchema>

const defaultValues: Partial<NotificationsFormValues> = {
  type: 'all',
  mobile: false,
  communication_emails: false,
  marketing_emails: false,
  social_emails: false,
  security_emails: true,
  communication_whatsapp: false,
  marketing_whatsapp: false,
  social_whatsapp: false,
  security_whatsapp: true,
}

export function NotificationsForm() {
  const form = useForm<NotificationsFormValues>({
    resolver: zodResolver(notificationsFormSchema),
    defaultValues,
  })

  const watchType = form.watch('type')

  // Efecto para desactivar switches si se selecciona "none"
  useEffect(() => {
    if (watchType === 'none') {
      form.setValue('communication_emails', false)
      form.setValue('marketing_emails', false)
      form.setValue('social_emails', false)
      form.setValue('communication_whatsapp', false)
      form.setValue('marketing_whatsapp', false)
      form.setValue('social_whatsapp', false)
    }
  }, [watchType, form])

  const onSubmit = (data: NotificationsFormValues) => {
    toast({
      title: 'Configuración actualizada correctamente',
      description: (
        <pre className='mt-2 w-[340px] rounded-md bg-slate-950 p-4'>
          <code className='text-white'>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='type'
          render={({ field }) => (
            <FormItem className='space-y-3'>
              <FormLabel>Deseo recibir notificaciones acerca de:</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className='flex flex-col space-y-1'
                >
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='all' />
                    </FormControl>
                    <FormLabel className='font-normal'>
                      Todas las notificaciones (mejoras, promociones y novedades)
                    </FormLabel>
                  </FormItem>
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='mentions' />
                    </FormControl>
                    <FormLabel className='font-normal'>
                      Solo promociones y mensajes comerciales
                    </FormLabel>
                  </FormItem>
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='improvements' />
                    </FormControl>
                    <FormLabel className='font-normal'>
                      Solo avisos sobre mejoras del sistema
                    </FormLabel>
                  </FormItem>
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='none' />
                    </FormControl>
                    <FormLabel className='font-normal'>
                      No deseo recibir notificaciones
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Preferencias por correo */}
        <EmailPreferences control={form.control} disabled={watchType === 'none'} />

        {/* Preferencias por WhatsApp */}
        <WhatsappPreferences control={form.control} disabled={watchType === 'none'} />

        {/* Consentimiento */}
        <AgreementSection control={form.control} />

        <Button type='submit' disabled={!form.watch('mobile')}>
          Actualizar configuración
        </Button>
      </form>
    </Form>
  )
}
