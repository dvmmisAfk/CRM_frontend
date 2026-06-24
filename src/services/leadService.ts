import { MOCK_LEADS } from '@/mocks'
import type { Lead, AiLeadScore } from '@/mocks'

const MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

const MOCK_AI_SCORES: Partial<Record<string, AiLeadScore>> = {}

export const leadService = {
  async getAll(params?: { status?: string; assigned_to?: string }) {
    if (MOCK) {
      await delay()
      let result = [...MOCK_LEADS]
      if (params?.status) result = result.filter(l => l.status === params.status)
      if (params?.assigned_to) result = result.filter(l => l.assigned_to === params.assigned_to)
      return result.map(l => ({ ...l, ai_score: MOCK_AI_SCORES[l.id] ?? l.ai_score }))
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Lead[]>('/leads', { params })
    return data
  },

  async getById(id: string) {
    if (MOCK) {
      await delay(200)
      const lead = MOCK_LEADS.find(l => l.id === id) ?? null
      if (lead) return { ...lead, ai_score: MOCK_AI_SCORES[id] ?? lead.ai_score }
      return null
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get<Lead>(`/leads/${id}`)
    return data
  },

  async create(payload: Partial<Lead>) {
    if (MOCK) {
      await delay()
      const lead: Lead = { ...payload as Lead, id: `l${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
      MOCK_LEADS.push(lead)
      return lead
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<Lead>('/leads', payload)
    return data
  },

  async runAiScore(id: string): Promise<AiLeadScore> {
    if (MOCK) {
      await delay(1800) // simulate AI processing time
      const lead = MOCK_LEADS.find(l => l.id === id)
      const score = Math.floor(Math.random() * 40) + 55
      const labels = ['hot', 'warm', 'cold'] as const
      const label = score >= 80 ? 'hot' : score >= 60 ? 'warm' : 'cold'
      const reasonings: Record<typeof labels[number], string[]> = {
        hot: [
          'Multiple engagement signals detected. Decision-maker confirmed. Budget authority in range. Strong close probability within 30 days.',
          'Referral origin with warm introduction. High urgency trigger: existing policy expires in 45 days. Recommend immediate follow-up call.',
        ],
        warm: [
          'Moderate engagement. Budget confirmed but timeline unclear. Nurture with targeted content. Follow up in 7-10 days.',
          'Contact at qualification stage. Interest confirmed but competitive evaluation in progress. Price positioning may be a factor.',
        ],
        cold: [
          'Low engagement signals. Budget constraints likely. Re-engage at next renewal cycle.',
          'Prospect unresponsive to 3 outreach attempts. Mark as dormant pending re-engagement campaign.',
        ],
      }
      const randomReasoning = reasonings[label][Math.floor(Math.random() * reasonings[label].length)]
      const aiScore: AiLeadScore = {
        score,
        label,
        reasoning: lead ? `${lead.prospect_name}: ${randomReasoning}` : randomReasoning,
        scored_at: new Date().toISOString(),
      }
      MOCK_AI_SCORES[id] = aiScore
      const idx = MOCK_LEADS.findIndex(l => l.id === id)
      if (idx >= 0) MOCK_LEADS[idx] = { ...MOCK_LEADS[idx], ai_score: aiScore, score }
      return aiScore
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<AiLeadScore>(`/leads/${id}/score`)
    return data
  },

  async update(id: string, payload: Partial<Lead>) {
    if (MOCK) {
      await delay()
      const idx = MOCK_LEADS.findIndex(l => l.id === id)
      if (idx >= 0) MOCK_LEADS[idx] = { ...MOCK_LEADS[idx], ...payload, updated_at: new Date().toISOString() }
      return MOCK_LEADS[idx]
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.patch<Lead>(`/leads/${id}`, payload)
    return data
  },
}
