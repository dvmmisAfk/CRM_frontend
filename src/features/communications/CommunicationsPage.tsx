import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Phone, Mail, MessageSquare, Smartphone, Users, Sparkles, Loader } from 'lucide-react'
import { SentimentBadge } from '@/components/shared/SentimentBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { useToast } from '@/components/shared/Toast'
import { communicationService } from '@/services/communicationService'
import { aiService } from '@/services/aiService'
import type { Communication } from '@/mocks'
import { MOCK_CLIENTS, MOCK_USERS } from '@/mocks'
import { formatDateTime } from '@/lib/formatters'

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  call: <Phone size={13} />,
  email: <Mail size={13} />,
  whatsapp: <MessageSquare size={13} />,
  sms: <Smartphone size={13} />,
  in_person: <Users size={13} />,
}

export function CommunicationsPage() {
  const [channelFilter, setChannelFilter] = useState('')
  const [directionFilter, setDirectionFilter] = useState('')
  const [summarizingId, setSummarizingId] = useState<string | null>(null)
  const [summaries, setSummaries] = useState<Record<string, string>>({})
  const toast = useToast()

  const { data: comms = [], isLoading } = useQuery({
    queryKey: ['communications', channelFilter, directionFilter],
    queryFn: () => communicationService.getAll({
      channel: channelFilter || undefined,
      direction: directionFilter || undefined,
    }),
  })

  const handleSummarize = async (comm: Communication) => {
    if (summaries[comm.id]) return
    setSummarizingId(comm.id)
    try {
      const summary = await aiService.summarizeCall(comm.content)
      setSummaries(prev => ({ ...prev, [comm.id]: summary }))
    } catch {
      toast.error('Summarize failed', 'AI service temporarily unavailable.')
    } finally {
      setSummarizingId(null)
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Communications</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">Unified log across all channels</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <select
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
        >
          <option value="">All channels</option>
          <option value="call">Call</option>
          <option value="email">Email</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="sms">SMS</option>
          <option value="in_person">In person</option>
        </select>
        <select
          value={directionFilter}
          onChange={(e) => setDirectionFilter(e.target.value)}
          className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
        >
          <option value="">All directions</option>
          <option value="inbound">Inbound</option>
          <option value="outbound">Outbound</option>
        </select>
        <span className="text-[12px] text-[#CBD2D9] ml-auto">{comms.length} records</span>
      </div>

      {isLoading ? (
        <div className="animate-pulse flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-28 bg-white rounded-[6px]" />)}
        </div>
      ) : comms.length === 0 ? (
        <EmptyState
          title="No communications yet"
          description="Communications across all channels will appear here once logged."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {comms.map((comm) => {
            const client = MOCK_CLIENTS.find(c => c.id === comm.client_id)
            const agent = MOCK_USERS.find(u => u.id === comm.agent_id)
            const existingSummary = summaries[comm.id] ?? comm.ai_summary

            return (
              <div key={comm.id} className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-4">
                <div className="flex items-start gap-4">
                  {/* Channel icon */}
                  <div className={`w-8 h-8 rounded-[4px] flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    comm.direction === 'inbound' ? 'bg-[#EBF0F8] text-[#1F3A5F]' : 'bg-[#F3F5F7] text-[#64748B]'
                  }`}>
                    {CHANNEL_ICONS[comm.channel]}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[12px] font-semibold text-[#0B1F3A] capitalize">{comm.channel}</span>
                      <span className="text-[11px] text-[#CBD2D9]">·</span>
                      <span className="text-[11px] text-[#64748B] capitalize">{comm.direction}</span>
                      {client && (
                        <>
                          <span className="text-[11px] text-[#CBD2D9]">·</span>
                          <span className="text-[11px] font-medium text-[#1F3A5F]">{client.name}</span>
                        </>
                      )}
                      {comm.subject && (
                        <>
                          <span className="text-[11px] text-[#CBD2D9]">·</span>
                          <span className="text-[11px] text-[#64748B] italic">{comm.subject}</span>
                        </>
                      )}
                    </div>

                    <p className="text-[13px] text-[#64748B] leading-relaxed line-clamp-2 mb-2">{comm.content}</p>

                    <div className="flex items-center gap-3 flex-wrap">
                      <SentimentBadge score={comm.sentiment_score} />
                      {comm.duration_seconds && (
                        <span className="text-[11px] text-[#CBD2D9] font-mono">{Math.floor(comm.duration_seconds / 60)}m {comm.duration_seconds % 60}s</span>
                      )}
                      <span className="text-[11px] text-[#CBD2D9] font-mono">{formatDateTime(comm.created_at)}</span>
                      {agent && <span className="text-[11px] text-[#CBD2D9]">by {agent.name}</span>}
                    </div>

                    {/* AI Summary */}
                    {existingSummary ? (
                      <div className="mt-3 px-3 py-2 bg-[#FFF8E6] rounded-[4px] border-l-2 border-[#C9A227]">
                        <p className="text-[11px] font-medium text-[#8B6914] mb-0.5 flex items-center gap-1"><Sparkles size={10} /> AI Summary</p>
                        <p className="text-[12px] text-[#64748B] leading-relaxed whitespace-pre-wrap">{existingSummary}</p>
                      </div>
                    ) : (comm.channel === 'call' || comm.channel === 'in_person') && (
                      <button
                        onClick={() => handleSummarize(comm)}
                        disabled={summarizingId === comm.id}
                        className="mt-2 flex items-center gap-1.5 text-[11px] text-[#64748B] hover:text-[#C9A227] transition-colors"
                      >
                        {summarizingId === comm.id ? <Loader size={11} className="animate-spin" /> : <Sparkles size={11} />}
                        Summarize with AI
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
