import { IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { useExpenses } from '../context/expenses-context'

export function PrimaryButtons() {
  const { setOpen, setCurrentRow } = useExpenses()

  const handleNewTransaction = () => {
    setCurrentRow(null) // Limpia cualquier fila seleccionada
    setOpen('create')   // Abre el drawer en modo creación
  }

  return (
    <div className='flex gap-2'>
      {/* <Button
        variant='outline'
        className='space-x-1'
        onClick={() => setOpen('import')}
      >
        <span>Importar</span> <IconDownload size={18} />
      </Button> */}
      <Button className='space-x-1' onClick={handleNewTransaction}>
        <span>Registrar</span> <IconPlus size={18} />
      </Button>
    </div>
  )
}
