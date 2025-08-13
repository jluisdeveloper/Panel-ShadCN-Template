import { Cross2Icon } from '@radix-ui/react-icons'
import { Table } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DataTableViewOptions } from './ViewOptions'
import { DataTableFacetedFilter } from './FacetedFilter'

interface DataTableToolbarProps<TData> {
  table: Table<TData>
}

export function DataTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className='flex items-center justify-between'>
      <div className='flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2'>
        {/* Filtro por descripción */}
        <Input
          placeholder='Buscar por descripción...'
          value={(table.getColumn('description')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('description')?.setFilterValue(event.target.value)
          }
          className='h-8 w-[150px] lg:w-[250px]'
        />

        <div className='flex gap-x-2'>
          {/* Filtro por tipo de transacción */}
          {/* {table.getColumn('transaction_type') && (
            <DataTableFacetedFilter
              column={table.getColumn('transaction_type')}
              title='Tipo'
              options={transactionTypes}
            />
          )} */}

          {/* Filtro dinámico por categoría */}
          {table.getColumn('category_name') && (
            <DataTableFacetedFilter
              column={table.getColumn('category_name')}
              title='Categoría'
              options={Array.from(
                table.getColumn('category_name')!.getFacetedUniqueValues().entries()
              ).map(([value]) => ({
                label: value as string,
                value: value as string,
              }))}
            />
          )}
        </div>

        {/* Botón para limpiar filtros */}
        {isFiltered && (
          <Button
            variant='ghost'
            onClick={() => table.resetColumnFilters()}
            className='h-8 px-2 lg:px-3'
          >
            Limpiar filtros
            <Cross2Icon className='ml-2 h-4 w-4' />
          </Button>
        )}
      </div>

      {/* Opciones de visibilidad de columnas */}
      <DataTableViewOptions table={table} />
    </div>
  )
}
