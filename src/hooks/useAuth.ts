import { useAuthStore } from '@/store/authStore'
import type { Role } from '@/lib/constants'

export function useAuth() {
  const user = useAuthStore((s) => s.user)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const setUser = useAuthStore((s) => s.setUser)
  const logout = useAuthStore((s) => s.logout)
  const hasRole = useAuthStore((s) => s.hasRole)

  return {
    user,
    isAuthenticated,
    role: user?.role as Role | undefined,
    setUser,
    logout,
    hasRole,
    isAdmin: user?.role === 'admin',
    isBroker: user?.role === 'broker',
    isAgent: user?.role === 'agent',
    isSupport: user?.role === 'support',
  }
}
