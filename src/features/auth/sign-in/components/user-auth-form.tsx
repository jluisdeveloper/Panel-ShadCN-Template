import { HTMLAttributes } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
// import { IconBrandFacebook, IconBrandGithub } from '@tabler/icons-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/password-input'
import { loginWithCredentials } from '@/services/authService'
import { useAuthStore } from '@/stores/authStore'
import { toast } from '@/hooks/use-toast'

type UserAuthFormProps = HTMLAttributes<HTMLDivElement>

const formSchema = z.object({
  document_number: z
    .string()
    .min(1, { message: 'Por favor ingresa tu número de documento' })
    .min(8, { message: 'El número de documento debe tener al menos 8 caracteres' }),
  password: z
    .string()
    .min(1, { message: 'Por favor ingresa tu contraseña' })
    .min(7, { message: 'La contraseña debe tener al menos 7 caracteres' }),
})

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      document_number: '',
      password: '',
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const response = await loginWithCredentials(data)

      login({
        access_token: response.access_token,
        refresh_token: response.refresh_token,
        expire_at: response.expire_at,
        user: response.user,
        roleable_data: response.roleable_data,
        membership_data: response.membership_data,
        currency: response.currency,
      })

      navigate({ to: '/' })
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      form.reset({ ...data, password: '' }) // Limpia la contraseña por seguridad
      toast({
        title: 'Error al iniciar sesión',
        description: err?.response?.data?.message || err.message || 'Credenciales incorrectas',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-2">
            <FormField
              control={form.control}
              name="document_number"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Número de documento</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej. 12345678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="••••••••"
                      {...field}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          form.handleSubmit(onSubmit)()
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
