import { MOCK_DOCUMENTS } from '@/mocks'
import type { Document } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export const documentService = {
  async getAll(params?: { client_id?: string; deal_id?: string; type?: string; signed?: boolean }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_DOCUMENTS]
      if (params?.client_id) result = result.filter(d => d.client_id === params.client_id)
      if (params?.deal_id) result = result.filter(d => d.deal_id === params.deal_id)
      if (params?.type) result = result.filter(d => d.type === params.type)
      if (params?.signed !== undefined) result = result.filter(d => d.signed === params.signed)
      return result
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Document[]>('/documents', { params })
    return data
  },

  async upload(payload: Partial<Document>) {
    if (MOCK) {
      await delay(1200) // simulate upload
      const doc: Document = { ...payload as Document, id: `doc${Date.now()}`, created_at: new Date().toISOString() }
      MOCK_DOCUMENTS.push(doc)
      return doc
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<Document>('/documents', payload)
    return data
  },
}
