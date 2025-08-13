import { useState } from "react";

import { Header } from "@/components/layout/header";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";

import { useIncomesList } from "./hooks/useIncomes";
import { Button } from "@/components/ui/button";
import { Main } from "@/components/layout/main";

import { TopNav } from "@/components/layout/top-nav";
import { topNavOptions } from "@/utils/topNav";

import { columns } from "./components/DataTable/columns";
import IncomesProvider from "./context/incomes-context";
import IncomesDialogs from "./components/Dialogs/IncomesDialogs";
import { DataTable } from "./components/DataTable";
import { PrimaryButtons } from "./components/PrimaryButtons";

import { DateRange } from "react-day-picker";
import { DateRangePicker } from "@/components/date-range-picker";
import { startOfMonth, endOfMonth } from "date-fns";

export default function IncomesPage() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });

  const [filterRange, setFilterRange] = useState(range);

  const {
    data,
    isLoading,
    // error
  } = useIncomesList(filterRange);

  return (
    <>
      <IncomesProvider>
        <Header fixed>
          <TopNav links={topNavOptions} />
          <div className="ml-auto flex items-center space-x-4">
            <Search />
            <ThemeSwitch />
            <ProfileDropdown />
          </div>
        </Header>

        <Main>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 space-y-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Mis Ingresos
              </h2>
              <p className="text-muted-foreground">Administrar mis ingresos</p>
            </div>
            <div className="flex items-center gap-2">
              <DateRangePicker value={range} onChange={setRange} />
              <Button
                className="hidden lg:inline-flex"
                size="sm"
                onClick={() => setFilterRange(range)}
              >
                Filtrar
              </Button>
            </div>

            <PrimaryButtons />
          </div>

          <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0">
            <DataTable
              data={data || []}
              columns={columns}
              isLoading={isLoading}
            />
          </div>
        </Main>

        <IncomesDialogs />
      </IncomesProvider>
    </>
  );
}
