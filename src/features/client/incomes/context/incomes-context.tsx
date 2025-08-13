import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { Income } from '../data/schema'

type DialogType = 'create' | 'update' | 'delete' | 'import'

interface IncomesContextType {
  open: DialogType | null
  setOpen: (str: DialogType | null) => void
  currentRow: Income | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Income | null>>
}

const IncomesContext = React.createContext<IncomesContextType | null>(null)

export default function IncomesProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<DialogType>(null)
  const [currentRow, setCurrentRow] = useState<Income | null>(null)

  return (
    <IncomesContext.Provider value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </IncomesContext.Provider>
  )
}

export const useIncomes = () => {
  const ctx = React.useContext(IncomesContext)
  if (!ctx) throw new Error('useIncomes debe usarse dentro de <IncomesProvider>')
  return ctx
}
