import { Sparkles, User, FileText, TrendingUp, MessageSquare } from 'lucide-react'
import { formatTimeAgo } from '@/lib/formatters'

export interface ActivityItem {
  id: string
  type: 'ai_score' | 'ai_summary' | 'new_lead' | 'policy_update' | 'communication'
  title: string
  description: string
  timestamp: string
  actor?: string
}

const icons: Record<ActivityItem['type'], React.ReactNode> = {
  ai_score: <Sparkles size={13} className="text-[#C9A227]" />,
  ai_summary: <Sparkles size={13} className="text-[#C9A227]" />,
  new_lead: <TrendingUp size={13} className="text-[#1F3A5F]" />,
  policy_update: <FileText size={13} className="text-[#1F8A5F]" />,
  communication: <MessageSquare size={13} className="text-[#64748B]" />,
}

const SAMPLE_FEED: ActivityItem[] = [
  { id: 'a1', type: 'ai_score', title: 'AI scored lead', description: 'Portsmith Manufacturing scored 88/100 — Hot', timestamp: '2026-06-24T09:30:00Z', actor: 'AI' },
  { id: 'a2', type: 'ai_summary', title: 'Call summary generated', description: 'NorthStar Logistics claim call summarised (14 min)', timestamp: '2026-06-24T08:45:00Z', actor: 'AI' },
  { id: 'a3', type: 'new_lead', title: 'New lead assigned', description: 'Olivia Hartman → Life Insurance inquiry', timestamp: '2026-06-23T09:05:00Z', actor: 'System' },
  { id: 'a4', type: 'policy_update', title: 'Policy moved to Renewal', description: 'Bright Future Schools Group Health renewal triggered', timestamp: '2026-06-23T07:00:00Z', actor: 'u4' },
  { id: 'a5', type: 'ai_score', title: 'AI scored lead', description: 'GreenPath Energy scored 74/100 — Warm', timestamp: '2026-06-23T12:15:00Z', actor: 'AI' },
  { id: 'a6', type: 'communication', title: 'Inbound email', description: 'Harbour Medical: renewal board approval pending until June 26', timestamp: '2026-06-23T16:30:00Z', actor: 'u3' },
]

interface Props { items?: ActivityItem[]; maxItems?: number }

export function ActivityFeed({ items = SAMPLE_FEED, maxItems = 8 }: Props) {
  const visible = items.slice(0, maxItems)

  return (
    <div className="flex flex-col">
      {visible.map((item, i) => (
        <div key={item.id} className={`flex items-start gap-3 py-3 ${i < visible.length - 1 ? 'border-b border-[#DDE1E7]' : ''}`}>
          <div className="w-6 h-6 rounded bg-[#F3F5F7] flex items-center justify-center flex-shrink-0 mt-0.5">
            {icons[item.type]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[13px] font-medium text-[#0B1F3A] truncate">{item.title}</p>
              <span className="text-[11px] text-[#CBD2D9] flex-shrink-0 font-mono">{formatTimeAgo(item.timestamp)}</span>
            </div>
            <p className="text-[12px] text-[#64748B] mt-0.5">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function AuditLogRow({ item }: { item: ActivityItem }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[#DDE1E7]">
      <span className="text-[11px] font-mono text-[#64748B] w-36 flex-shrink-0">{new Date(item.timestamp).toLocaleString()}</span>
      <div className="w-5 h-5 flex items-center justify-center">{icons[item.type]}</div>
      <div className="flex-1 min-w-0">
        <span className="text-[13px] text-[#11202E]">{item.title}</span>
        <span className="text-[12px] text-[#64748B] ml-2">{item.description}</span>
      </div>
      <span className="text-[11px] text-[#CBD2D9] flex items-center gap-1"><User size={11} />{item.actor ?? 'System'}</span>
    </div>
  )
}
