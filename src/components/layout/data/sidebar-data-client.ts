import {
  IconLayoutDashboard,
  IconArrowDownCircle,
  IconArrowUpCircle,
  // IconTarget,
  IconReportMoney,
  // IconReportAnalytics,
  IconUser,
  IconEdit,
} from '@tabler/icons-react'
import { type NavGroup } from '../types'

export const navGroupsClient: NavGroup[] = [
  {
    title: 'General',
    items: [
      {
        title: 'Dashboard',
        url: '/',
        icon: IconLayoutDashboard,
      },
      {
        title: 'Mis ingresos',
        url: '/client/incomes',
        icon: IconArrowUpCircle,
      },
      {
        title: 'Mis gastos',
        url: '/client/expenses',
        icon: IconArrowDownCircle,
      },
      // {
      //   title: 'Mis metas',
      //   url: '/client/goals',
      //   icon: IconTarget,
      // },
    ],
  },
  {
    title: 'Reportes',
    items: [
      {
        title: 'Reporte de ingresos',
        url: '/client/reports/incomes',
        icon: IconReportMoney,
      },
      {
        title: 'Reporte de gastos',
        url: '/client/reports/expenses',
        icon: IconReportMoney,
      },
      // {
      //   title: 'Estado de metas',
      //   url: '/client/reports/goals',
      //   icon: IconReportAnalytics,
      // },
    ],
  },
  {
    title: 'Mi cuenta',
    items: [
      {
        title: 'Perfil',
        url: '/settings',
        icon: IconUser,
      },
      {
        title: 'Editar datos',
        url: '/settings/account',
        icon: IconEdit,
      },
    ],
  },
]
