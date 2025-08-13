/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  FormField,
  FormItem,
  FormLabel,
  FormDescription,
  FormControl,
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Link } from "@tanstack/react-router"

interface Props {
  control: any
}

export const AgreementSection = ({ control }: Props) => {
  return (
    <FormField
      control={control}
      name="mobile"
      render={({ field }) => (
        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
          <FormControl>
            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
          </FormControl>
          <div className="space-y-1 leading-none">
            <FormLabel>Estoy de acuerdo con la configuración actual</FormLabel>
            <FormDescription>
              Puedes modificar esto en cualquier momento. Revisa nuestros{" "}
              <Link
                to="/settings"
                className="underline decoration-dashed underline-offset-4 hover:decoration-solid"
              >
                términos de uso
              </Link>
              .
            </FormDescription>
          </div>
        </FormItem>
      )}
    />
  )
}