import { Header } from "@/components/layout/header";
import { TopNav } from "@/components/layout/top-nav";
import { Main } from "@/components/layout/main";
import { topNavOptions } from "@/utils/topNav";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { ProfileDropdown } from "@/components/profile-dropdown";

const ExpensesReportPage = () => {
  return (
    <>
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
            <h2 className="text-2xl font-bold tracking-tight">Reporte general de Gastos</h2>
            <p className="text-muted-foreground">Reporte anual</p>
          </div>
        </div>        
      </Main>
    </>
  );
};

export default ExpensesReportPage;
