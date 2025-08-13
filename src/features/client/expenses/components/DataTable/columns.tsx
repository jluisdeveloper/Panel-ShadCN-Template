import { ColumnDef } from '@tanstack/react-table'
import { Expense } from '../../data/types'
import { ColumnHeader } from './ColumnHeader'
import { RowActions } from './RowActions'
import { getCurrencySymbol } from "@/utils/getCurrencySymbol"

export const columns: ColumnDef<Expense>[] = [
  {
    accessorKey: 'description',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Descripción' />
    ),
  },
  {
    accessorKey: 'amount',
    header: ({ column }) => (
      <ColumnHeader column={column} title={`Monto (${getCurrencySymbol()})`} />
    ),
    cell: ({ row }) => `${getCurrencySymbol()} ${row.getValue('amount')}`,
  },
  {
    accessorKey: 'category_name',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Categoría' />
    ),
    cell: ({ row }) => <span>{row.getValue('category_name')}</span>,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: 'transaction_date',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Fecha' />
    ),
  },
  {
    accessorKey: 'transaction_time',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Hora' />
    ),
    cell: ({ row }) => {
      const time = new Date(row.getValue('transaction_time')).toLocaleTimeString('es-PE', {
        hour: '2-digit',
        minute: '2-digit',
      })
      return <span>{time}</span>
    }
  },
  // {
  //   accessorKey: 'created_at',
  //   header: ({ column }) => (
  //     <ColumnHeader column={column} title='Registrado el' />
  //   ),
  // },
  {
    accessorKey: 'updated_at',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Fecha de Registro' />
    ),
    cell: ({ row }) => {
      const raw = row.getValue('updated_at') as string
      const date = new Date(raw)
  
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
  
      const formatted = `${year}-${month}-${day} ${hour}:${minute}`
  
      return <span>{formatted}</span>
    }
  },
  {
    id: 'actions',
    header: ({ column }) => (
      <ColumnHeader column={column} title='Acciones' />
    ),
    cell: ({ row }) => <RowActions row={row} />,
  },
]
