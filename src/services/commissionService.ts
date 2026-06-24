import { MOCK_COMMISSIONS } from '@/mocks'
import type { Commission } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export const commissionService = {
  async getAll(params?: { agent_id?: string; status?: string; period?: string }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_COMMISSIONS]
      if (params?.agent_id) result = result.filter(c => c.agent_id === params.agent_id)
      if (params?.status) result = result.filter(c => c.status === params.status)
      if (params?.period) result = result.filter(c => c.period === params.period)
      return result
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Commission[]>('/commissions', { params })
    return data
  },
}
