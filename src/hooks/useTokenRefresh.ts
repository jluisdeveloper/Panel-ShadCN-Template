// src/hooks/useTokenRefresh.ts
import { useEffect } from 'react'
import { refreshToken } from '@/services/authService'
import { useAuthStore } from '@/stores/authStore'

export function useTokenRefresh() {
  const {
    access_token,
    refresh_token,
    expire_at,
    isAuthenticated,
    login,
    logout,
  } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || !access_token || !refresh_token || !expire_at) return

    const expiresInMs = parseInt(expire_at) * 1000 - Date.now()
    const refreshThreshold = 2 * 60 * 1000 // 2 minutos

    const timeout = setTimeout(async () => {
      try {
        const newSession = await refreshToken(refresh_token)
        login({
          access_token: newSession.access_token,
          refresh_token: newSession.refresh_token,
          expire_at: newSession.expire_at,
          user: newSession.user,
          roleable_data: newSession.roleable_data,
          membership_data: newSession.membership_data
        })
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error al refrescar token:', err)
        logout()
      }
    }, expiresInMs - refreshThreshold)

    return () => clearTimeout(timeout)
  }, [access_token, refresh_token, expire_at, isAuthenticated])
}
