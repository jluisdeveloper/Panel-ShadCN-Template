import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'
import { refreshToken } from '@/services/authService'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
})

// Interceptor de solicitud: inyecta token y refresca si está por expirar
axiosInstance.interceptors.request.use(async (config) => {
  const {
    access_token,
    refresh_token: currentRefreshToken,
    expire_at,
    login,
    logout,
  } = useAuthStore.getState()

  if (!access_token || !currentRefreshToken || !expire_at) return config

  const expiresInMs = parseInt(expire_at) * 1000 - Date.now()
  const refreshThreshold = 2 * 60 * 1000 // 2 minutos antes de expirar

  try {
    if (expiresInMs < refreshThreshold) {
      const newSession = await refreshToken(currentRefreshToken)
      login({
        access_token: newSession.access_token,
        refresh_token: newSession.refresh_token,
        expire_at: newSession.expire_at,
        user: newSession.user,
        roleable_data: newSession.roleable_data,
      })
      config.headers.Authorization = `Bearer ${newSession.access_token}`
    } else {
      config.headers.Authorization = `Bearer ${access_token}`
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('Error al refrescar token automáticamente:', error)
    logout()
    window.location.href = '/sign-in-2' // redirección directa
  }

  return config
})

// Interceptor de respuesta: logout y redirección si el token es inválido
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const logout = useAuthStore.getState().logout
      logout()
      window.location.href = '/sign-in-2' // 👈 evita usar router
    }
    return Promise.reject(error)
  }
)
