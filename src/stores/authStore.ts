import { create } from 'zustand'
import { logoutUser } from '@/services/authService'

interface User {
  id: string
  document_number: string
  phone: string
  status: string
  roleable_type: string
  roleable_id: string
  created_at: string
  updated_at: string
}

interface RoleableData {
  id: string
  document_number: string
  phone: string
  status: string
  currency_id: string
  created_at: string
  updated_at: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}
interface CurrencyData {
  id: string
  name: string
  slug: string
  symbol: string
  created_at: string
  updated_at: string
}

interface MembershipData {
  id: string
  name: string
  code: string
  description: string
  duration_months: number
  pen_price: number
  dollar_price: number
  created_at: string
  updated_at: string
}

interface AuthState {
  access_token: string
  refresh_token: string
  expire_at: string
  user: User | null
  currency: CurrencyData | null
  roleable_data: RoleableData | null
  membership_data: MembershipData | null
  isAuthenticated: boolean
  login: (payload: Partial<AuthState>) => void
  logout: () => void
  hydrate: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  access_token: '',
  refresh_token: '',
  expire_at: '',
  user: null,
  roleable_data: null,
  currency: null,
  membership_data: null,
  isAuthenticated: false,

  login: (payload) => {
    localStorage.setItem('auth', JSON.stringify(payload))
    set({
      ...payload,
      isAuthenticated: true,
    })
  },

  logout: async () => {
    try {
      const token = useAuthStore.getState().access_token
      if (token) {
        await logoutUser(token)
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Error al cerrar sesión en backend:', error)
      // podemos ignorarlo o loguearlo, pero igual limpiamos el frontend
    }
  
    localStorage.removeItem('auth')
    set({
      access_token: '',
      refresh_token: '',
      expire_at: '',
      user: null,
      roleable_data: null,
      membership_data: null,
      currency: null,
      isAuthenticated: false,
    })
  },

  hydrate: () => {
    const data = localStorage.getItem('auth')
    if (data) {
      const parsed = JSON.parse(data)
      set({
        ...parsed,
        isAuthenticated: !!parsed.access_token,
      })
    }
  },
}))