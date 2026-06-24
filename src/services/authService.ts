import { MOCK_CREDENTIALS } from '@/mocks'
import type { User } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms))

export interface LoginPayload { email: string; password: string; totp_code?: string }
export interface AuthResponse { access_token: string; refresh_token: string; user: User }

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    if (MOCK) {
      await delay()
      const entry = MOCK_CREDENTIALS[payload.email.toLowerCase()]
      if (!entry || entry.password !== payload.password) {
        throw new Error('Invalid email or password.')
      }
      const token = `mock_access_${entry.user.id}_${Date.now()}`
      const refresh = `mock_refresh_${entry.user.id}`
      return { access_token: token, refresh_token: refresh, user: entry.user }
    }
    const { default: apiClient } = await import('@/lib/apiClient')
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload)
    return data
  },

  async refresh(refresh_token: string): Promise<AuthResponse> {
    if (MOCK) {
      await delay(200)
      return { access_token: 'mock_refreshed_token', refresh_token, user: MOCK_CREDENTIALS[Object.keys(MOCK_CREDENTIALS)[0]].user }
    }
    const { default: apiClient } = await import('@/lib/apiClient')
    const { data } = await apiClient.post<AuthResponse>('/auth/refresh', { refresh_token })
    return data
  },
}
