import axios from 'axios'
import { User } from '@/types/user'
import { RoleableData } from '@/types/roleable'
import { CurrencyData } from "@/types/currency"
import { MembershipData } from '@/types/membership'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export interface LoginRequest {
  document_number: string
  password: string
}

export interface LoginResponse {
  access_token: string
  refresh_token: string
  expire_at: string
  user: User
  roleable_data: RoleableData
  membership_data: MembershipData
  currency: CurrencyData
}

export interface RefreshResponse {
  access_token: string
  refresh_token: string
  expire_at: string // timestamp tipo UNIX en segundos
  user: User
  roleable_data: RoleableData
  membership_data: MembershipData
  currency: CurrencyData
}

export const loginWithCredentials = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  try {
    const res = await axios.post(`${API_BASE_URL}/api/v1/general/users/sign_in`, credentials)
    return res.data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    throw new Error(err?.response?.data?.message || 'Error de red al iniciar sesión')
  }
}

export const logoutUser = async (access_token: string) => {
  return axios.delete(`${API_BASE_URL}/api/v1/general/users/sign_out`, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })
}

export const refreshToken = async (refresh_token: string): Promise<RefreshResponse> => {
  const response = await axios.post(`${API_BASE_URL}/api/v1/general/users/tokens`, {
    refresh_token,
  })
  return response.data
}
