import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/header";
import { Main } from "@/components/layout/main";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { TopNav } from "@/components/layout/top-nav";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { WeeklyComparisonChart } from "./components/WeeklyComparisonChart";
import { ExpensesByCategoryReport } from "./components/ExpensesByCategoryReport";
import { topNavOptions } from "@/utils/topNav";

import { TotalIncomesCard } from "./components/Cards/TotalIncomes";
import { TotalExpensesCard } from "./components/Cards/TotalExpenses";
import { GoalsCard } from "./components/Cards/Goals";
import { RemidersCard } from "./components/Cards/Reminder";

import { IconProgressHelp } from "@tabler/icons-react";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <TopNav links={topNavOptions} />
        <div className="ml-auto flex items-center space-x-4">
          <Search />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      {/* ===== Main ===== */}
      <Main>
        <div className="mb-2 flex items-center justify-between space-y-2">
          <h1 className="flex items-center gap-1 text-2xl font-bold tracking-tight">
            Dashboard
            <TooltipProvider delayDuration={0}>
              <Tooltip open={open} onOpenChange={setOpen}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="cursor-pointer text-muted-foreground outline-none"
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    onClick={() => setOpen((prev: any) => !prev)}
                  >
                    <IconProgressHelp className="h-5 w-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  className="w-[250px] bg-black p-3"
                  side="bottom"
                >
                  <p className="text-center text-white">
                    Este reporte general corresponde al mes actual. Si deseas
                    consultar un mes específico, puedes dirigirte a la sección
                    de reportes.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </h1>
          <div className="flex items-center space-x-2">
            <Button>Descargar Reporte Mensual</Button>
          </div>
        </div>
        <Tabs
          orientation="vertical"
          defaultValue="overview"
          className="space-y-4"
        >
          <div className="w-full overflow-x-auto pb-2">
            <TabsList>
              <TabsTrigger value="overview">Resumen General</TabsTrigger>
              <TabsTrigger value="analytics" disabled>
                Ingresos
              </TabsTrigger>
              <TabsTrigger value="reports" disabled>
                Gastos
              </TabsTrigger>
              <TabsTrigger value="notifications" disabled>
                Metas
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <TotalIncomesCard />
              <TotalExpensesCard />
              <GoalsCard />
              <RemidersCard />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-8">
              <Card className="col-span-1 lg:col-span-5">
                <CardHeader>
                  <CardTitle>Comparativa por Semanas</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <WeeklyComparisonChart />
                </CardContent>
              </Card>
              <Card className="col-span-1 lg:col-span-3">
                <CardHeader>
                  <CardTitle>Gastos por categorías</CardTitle>
                  <CardDescription>
                    Estas son las categorías en que tienes más gastos.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ExpensesByCategoryReport />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  );
}
