import { ConfirmDialog } from "@/components/confirm-dialog";
import { useIncomes } from "../../context/incomes-context";
import { IncomeMutateDrawer } from "../Drawer/IncomeMutateDrawer";
import { TransactionsImportDialog } from "./transaction-import-dialog";
import { useDeleteIncome } from "../../hooks/useIncomes";

export default function IncomesDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useIncomes();

  const deleteMutation = useDeleteIncome();

  return (
    <>
      <IncomeMutateDrawer
        key="transaction-create"
        open={open === "create"}
        onOpenChange={() => setOpen("create")}
      />

      <TransactionsImportDialog
        key="transactions-import"
        open={open === "import"}
        onOpenChange={() => setOpen("import")}
      />

      {currentRow && (
        <>
          <IncomeMutateDrawer
            key={`transaction-update-${currentRow.id}`}
            open={open === "update"}
            onOpenChange={() => {
              setOpen("update");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentRow={currentRow}
          />

          <ConfirmDialog
            key="transaction-delete"
            destructive
            open={open === "delete"}
            onOpenChange={() => {
              setOpen("delete");
            }}
            handleConfirm={() => {
              if (!currentRow?.id) return;
              deleteMutation.mutate(
                { id: currentRow.id },
                {
                  onSuccess: () => {
                    setOpen(null);
                    setCurrentRow(null);
                  },
                }
              );
            }}
            className="max-w-md"
            title={`¿Eliminar esta transacción: ${currentRow.description}?`}
            desc={
              <>
                Estás a punto de eliminar una transacción{" "}
                <strong>{currentRow.description}</strong>. <br />
                Esta acción no se puede deshacer.
              </>
            }
            confirmText="Eliminar"
          />
        </>
      )}
    </>
  );
}
