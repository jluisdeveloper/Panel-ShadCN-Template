import {
  // AudioWaveform,
  Command,
  // GalleryVerticalEnd,
} from 'lucide-react'
import { type SidebarData } from '../types'

// Importamos todos los navGroups
import { navGroupsClient } from './sidebar-data-client'
import { navGroupsAdmin } from './sidebar-data-admin'


// Obtenemos el role desde localStorage
const auth_data = JSON.parse(localStorage.getItem("auth") ?? '{}');
const roleable_data = auth_data?.roleable_data
const user_data = auth_data?.user?.roleable_type

const role = typeof window !== 'undefined' ? user_data : 'client'

// Función para obtener los navGroups correctos
function getNavGroupsByRole(role: string | null) {
  switch (role) {
    case 'Client':
      return navGroupsClient
    case 'Admin':
        return navGroupsAdmin
    default:
      return navGroupsClient
  }
}

export const sidebarData: SidebarData = {
  user: {
    name: roleable_data?.first_name || "Usuario Foxy",
    email: roleable_data?.email || "Usuario Foxy",
    avatar: '/avatars/foxy.jpg',
  },
  teams: [
    {
      name: 'Foxy Finanzas',
      logo: Command,
      plan: 'por Qwerty Solutions',
    },
    // {
    //   name: 'Ahorro Meta',
    //   logo: GalleryVerticalEnd,
    //   plan: 'Plan Ahorro',
    // },
    // {
    //   name: 'ControlGastos',
    //   logo: AudioWaveform,
    //   plan: 'Plan Gasto',
    // },
  ],
  navGroups: getNavGroupsByRole(role),
}
