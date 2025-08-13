import {
  IconLayoutDashboard,
  IconUser,
  IconEdit,
} from '@tabler/icons-react'
import { type NavGroup } from '../types'

export const navGroupsAdmin: NavGroup[] = [
  {
    title: 'General',
    items: [
      {
        title: 'Dashboard',
        url: '/',
        icon: IconLayoutDashboard,
      },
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
