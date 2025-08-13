import { useAuthStore } from '@/stores/authStore'

export const authGuard = () => {
  const { isAuthenticated } = useAuthStore.getState()
  if (!isAuthenticated) {
    return {
      redirect: {
        to: '/sign-in',
      },
    }
  }
  return true
}