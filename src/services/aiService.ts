const MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export interface ChatMessage { role: 'user' | 'assistant'; content: string }

const MOCK_RESPONSES: Record<string, string> = {
  default: "I've reviewed the context. Based on the client's policy history and recent communications, here's my analysis:\n\n**Key findings:**\n- The client has maintained consistent premium payments over 18 months\n- Their risk profile has improved since the last underwriting review\n- Two renewal opportunities are approaching within the next 45 days\n\n**Recommended actions:**\n1. Schedule a renewal call before July 15\n2. Prepare a comparative quote for the expanded coverage they mentioned\n3. Flag the KYC expiry — documents need refreshing before the renewal can be bound\n\nWould you like me to draft a follow-up email or pull up the specific policy details?",
  email: "**Subject:** Your Policy Renewal — Action Required Before July 15\n\nDear [Client Name],\n\nI hope this message finds you well. As we approach your policy renewal date, I wanted to reach out personally to ensure a smooth transition.\n\nYour current coverage has served you well this year, and I'd like to discuss a few options that could enhance your protection while keeping premiums competitive.\n\n**Proposed next step:** A 20-minute call at your convenience this week to walk through your renewal options.\n\nWould Thursday at 10 AM or Friday at 2 PM work for you?\n\nWarm regards,\n[Agent Name]\n[Brokerage Name]",
  score: "**Lead Score Analysis**\n\nScore: 84/100 — **Hot**\n\n**Why this score:**\n- Decision-maker contact confirmed (+15 pts)\n- Active policy expiring in 60 days (+20 pts)\n- Previous positive engagement history (+12 pts)\n- Budget authority confirmed (+10 pts)\n- Multi-policy opportunity detected (+8 pts)\n\n**Risk factors:**\n- One competing quote received (-8 pts)\n- No response to last two emails (-5 pts)\n\n**Recommended action:** Direct phone call within 24 hours. Emphasize the renewal window and the advantage of our multi-policy bundling.",
  summary: "**Client Summary — AI Generated**\n\nThis client has been with the brokerage for 14 months. They hold two active policies totaling $320,000 in coverage value with $9,800 in annual premium.\n\n**Relationship health:** Positive. Four communications in the last 90 days, all with positive sentiment scores (avg. 0.78).\n\n**Risk indicators:** None currently. KYC documentation is current. No claims history.\n\n**Upcoming actions:** Renewal due in 38 days. Client has indicated interest in expanding coverage based on the last call summary.\n\n**AI confidence:** High (based on 12 data points across policy, communication, and claims records).",
}

async function streamText(text: string, onToken: (token: string) => void, delay = 30) {
  const words = text.split(' ')
  for (const word of words) {
    await new Promise<void>((r) => setTimeout(r, delay + Math.random() * 20))
    onToken(word + ' ')
  }
}

export const aiService = {
  async chat(messages: ChatMessage[], onToken: (token: string) => void): Promise<void> {
    if (MOCK) {
      const lastMsg = messages[messages.length - 1]?.content.toLowerCase() ?? ''
      let response = MOCK_RESPONSES.default
      if (lastMsg.includes('email') || lastMsg.includes('draft')) response = MOCK_RESPONSES.email
      if (lastMsg.includes('score') || lastMsg.includes('why')) response = MOCK_RESPONSES.score
      if (lastMsg.includes('summar')) response = MOCK_RESPONSES.summary
      await streamText(response, onToken)
      return
    }
    const { default: api } = await import('@/lib/apiClient')
    const response = await fetch(`${api.defaults.baseURL}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: api.defaults.headers.common?.Authorization as string ?? '' },
      body: JSON.stringify({ messages }),
    })
    const reader = response.body?.getReader()
    const decoder = new TextDecoder()
    if (!reader) return
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      onToken(decoder.decode(value))
    }
  },

  async summarizeCall(content: string): Promise<string> {
    if (MOCK) {
      await new Promise<void>((r) => setTimeout(r, 1500))
      return `**AI Call Summary**\n\nDuration: ~${Math.floor(Math.random() * 15 + 5)} minutes\nSentiment: Positive (0.${Math.floor(Math.random() * 20 + 70)})\n\nKey discussion points:\n- Policy coverage review and upcoming renewal\n- Client requested comparative quote for additional coverage\n- Follow-up scheduled for next week\n\n**Action items:**\n- Send revised premium schedule\n- Prepare multi-policy bundle comparison\n- Update CRM with new contact preferences`
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<{ summary: string }>('/ai/summarize-call', { content })
    return data.summary
  },

  async draftEmail(context: string): Promise<string> {
    if (MOCK) {
      await new Promise<void>((r) => setTimeout(r, 1200))
      return MOCK_RESPONSES.email
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<{ draft: string }>('/ai/draft-email', { context })
    return data.draft
  },

  async getLeadInsights(lead_id: string): Promise<string> {
    if (MOCK) {
      await new Promise<void>((r) => setTimeout(r, 1000))
      return MOCK_RESPONSES.score
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.post<{ insights: string }>('/ai/lead-insights', { lead_id })
    return data.insights
  },

  async getDashboardReport() {
    if (MOCK) {
      await new Promise<void>((r) => setTimeout(r, 600))
      return {
        new_leads_today: 3,
        active_policies: 28,
        renewals_30_days: 7,
        commission_mtd: 52400,
        at_risk_clients: 4,
        conversion_rate: 0.34,
        avg_policy_value: 387500,
        ai_interactions_mtd: 142,
      }
    }
    const { default: api } = await import('@/lib/apiClient')
    const { data } = await api.get('/reports/dashboard')
    return data
  },
}
