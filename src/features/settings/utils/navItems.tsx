import {
  IconShieldLockFilled,
  IconNotification,
  IconPalette,
  IconTool,
  IconUser,
} from '@tabler/icons-react'

export const clientSidebarNavItems = [
  {
    title: 'Perfil',
    icon: <IconUser size={18} />,
    href: '/settings',
  },
  {
    title: 'Cuenta',
    icon: <IconTool size={18} />,
    href: '/settings/account',
  },
  {
    title: 'Apariencia',
    icon: <IconPalette size={18} />,
    href: '/settings/appearance',
  },
  {
    title: 'Notificaciones',
    icon: <IconNotification size={18} />,
    href: '/settings/notifications',
  },
  {
    title: 'Seguridad',
    icon: <IconShieldLockFilled size={18} />,
    href: '/settings/display',
  },
]

export const adminSidebarNavItems = [
  {
    title: 'Perfil',
    icon: <IconUser size={18} />,
    href: '/settings',
  },
  // {
  //   title: 'Cuenta',
  //   icon: <IconTool size={18} />,
  //   href: '/settings/account',
  // },
  {
    title: 'Apariencia',
    icon: <IconPalette size={18} />,
    href: '/settings/appearance',
  },
  // {
  //   title: 'Notificaciones',
  //   icon: <IconNotification size={18} />,
  //   href: '/settings/notifications',
  // },
  {
    title: 'Seguridad',
    icon: <IconShieldLockFilled size={18} />,
    href: '/settings/display',
  },
]