import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { Expense } from '../data/schema'

type DialogType = 'create' | 'update' | 'delete' | 'import'

interface ExpensesContextType {
  open: DialogType | null
  setOpen: (str: DialogType | null) => void
  currentRow: Expense | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Expense | null>>
}

const ExpensesContext = React.createContext<ExpensesContextType | null>(null)

export default function ExpensesProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<DialogType>(null)
  const [currentRow, setCurrentRow] = useState<Expense | null>(null)

  return (
    <ExpensesContext.Provider value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </ExpensesContext.Provider>
  )
}

export const useExpenses = () => {
  const ctx = React.useContext(ExpensesContext)
  if (!ctx) throw new Error('useExpenses debe usarse dentro de <ExpensesProvider>')
  return ctx
}
