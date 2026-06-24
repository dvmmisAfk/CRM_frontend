import { MOCK_DEALS } from '@/mocks'
import type { Deal } from '@/mocks'
import type { LifecycleStage } from '@/lib/constants'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export const dealService = {
  async getAll(params?: { client_id?: string; agent_id?: string; stage?: LifecycleStage; status?: string }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_DEALS]
      if (params?.client_id) result = result.filter(d => d.client_id === params.client_id)
      if (params?.agent_id) result = result.filter(d => d.agent_id === params.agent_id)
      if (params?.stage) result = result.filter(d => d.stage === params.stage)
      if (params?.status) result = result.filter(d => d.status === params.status)
      return result
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Deal[]>('/deals', { params })
    return data
  },

  async getById(id: string) {
    if (MOCK) {
      await delay(200)
      return MOCK_DEALS.find(d => d.id === id) ?? null
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Deal>(`/deals/${id}`)
    return data
  },

  async create(payload: Partial<Deal>) {
    if (MOCK) {
      await delay()
      const deal: Deal = { ...payload as Deal, id: `d${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
      MOCK_DEALS.push(deal)
      return deal
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<Deal>('/deals', payload)
    return data
  },

  async updateStage(id: string, stage: LifecycleStage) {
    if (MOCK) {
      await delay()
      const idx = MOCK_DEALS.findIndex(d => d.id === id)
      if (idx >= 0) MOCK_DEALS[idx] = { ...MOCK_DEALS[idx], stage, updated_at: new Date().toISOString() }
      return MOCK_DEALS[idx]
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.patch<Deal>(`/deals/${id}/stage`, { stage })
    return data
  },

  // Claims: derived from deals with status="claim"
  // NOTE: This is a filtered view of deals. Swap to GET /claims when backend endpoint is available.
  async getClaims() {
    if (MOCK) {
      await delay()
      return MOCK_DEALS.filter(d => d.status === 'claim')
    }
    const { default: api } = await import('@/lib/apiClient')
    // TODO: replace with GET /claims when endpoint is ready
    const { data } = await api.get<Deal[]>('/deals', { params: { status: 'claim' } })
    return data
  },
}
