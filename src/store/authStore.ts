import { create } from 'zustand'
import type { User } from '@/mocks'
import type { Role } from '@/lib/constants'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User, accessToken: string, refreshToken: string) => void
  logout: () => void
  hasRole: (roles: Role[]) => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user, accessToken, refreshToken) => {
    sessionStorage.setItem('crm_access_token', accessToken)
    sessionStorage.setItem('crm_refresh_token', refreshToken)
    sessionStorage.setItem('crm_user', JSON.stringify(user))
    set({ user, isAuthenticated: true })
  },

  logout: () => {
    sessionStorage.clear()
    set({ user: null, isAuthenticated: false })
  },

  hasRole: (roles) => {
    const { user } = get()
    return user ? roles.includes(user.role as Role) : false
  },
}))

// Rehydrate from sessionStorage on first load
const stored = sessionStorage.getItem('crm_user')
if (stored) {
  try {
    const user = JSON.parse(stored) as User
    useAuthStore.getState().setUser(
      user,
      sessionStorage.getItem('crm_access_token') ?? '',
      sessionStorage.getItem('crm_refresh_token') ?? ''
    )
  } catch {
    sessionStorage.clear()
  }
}
