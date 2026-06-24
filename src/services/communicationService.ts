import { MOCK_COMMUNICATIONS } from '@/mocks'
import type { Communication } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export const communicationService = {
  async getAll(params?: { client_id?: string; channel?: string; direction?: string }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_COMMUNICATIONS].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      if (params?.client_id) result = result.filter(c => c.client_id === params.client_id)
      if (params?.channel) result = result.filter(c => c.channel === params.channel)
      if (params?.direction) result = result.filter(c => c.direction === params.direction)
      return result
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Communication[]>('/communications', { params })
    return data
  },

  async create(payload: Partial<Communication>) {
    if (MOCK) {
      await delay()
      const comm: Communication = { ...payload as Communication, id: `comm${Date.now()}`, created_at: new Date().toISOString() }
      MOCK_COMMUNICATIONS.push(comm)
      return comm
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<Communication>('/communications', payload)
    return data
  },
}
