import { MOCK_CLIENTS } from '@/mocks'
import type { Client } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export const clientService = {
  async getAll(params?: { search?: string; kyc_status?: string; assigned_agent_id?: string }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_CLIENTS]
      if (params?.search) {
        const s = params.search.toLowerCase()
        result = result.filter(c => c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s))
      }
      if (params?.kyc_status) result = result.filter(c => c.kyc_status === params.kyc_status)
      if (params?.assigned_agent_id) result = result.filter(c => c.assigned_agent_id === params.assigned_agent_id)
      return result
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Client[]>('/clients', { params })
    return data
  },

  async getById(id: string) {
    if (MOCK) {
      await delay(200)
      return MOCK_CLIENTS.find(c => c.id === id) ?? null
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Client>(`/clients/${id}`)
    return data
  },

  async create(payload: Partial<Client>) {
    if (MOCK) {
      await delay()
      const newClient: Client = { ...payload as Client, id: `c${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
      MOCK_CLIENTS.push(newClient)
      return newClient
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<Client>('/clients', payload)
    return data
  },

  async update(id: string, payload: Partial<Client>) {
    if (MOCK) {
      await delay()
      const idx = MOCK_CLIENTS.findIndex(c => c.id === id)
      if (idx >= 0) MOCK_CLIENTS[idx] = { ...MOCK_CLIENTS[idx], ...payload, updated_at: new Date().toISOString() }
      return MOCK_CLIENTS[idx]
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.patch<Client>(`/clients/${id}`, payload)
    return data
  },
}
