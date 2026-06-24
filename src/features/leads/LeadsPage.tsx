import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { LayoutGrid, List, Plus, Sparkles, Loader, TrendingUp } from 'lucide-react'
import { KanbanBoard } from '@/components/shared/KanbanBoard'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Drawer } from '@/components/shared/Drawer'
import { EmptyState } from '@/components/shared/EmptyState'
import { useToast } from '@/components/shared/Toast'
import { leadService } from '@/services/leadService'
import type { Lead } from '@/mocks'
import { LEAD_STATUSES } from '@/lib/constants'
import { formatCurrency, formatTimeAgo } from '@/lib/formatters'
import { MOCK_USERS } from '@/mocks'

const KANBAN_COLORS: Record<string, string> = {
  new: '#64748B', contacted: '#C9A227', qualified: '#1F8A5F', converted: '#0B1F3A', lost: '#CBD2D9'
}

export function LeadsPage() {
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [scoringId, setScoringId] = useState<string | null>(null)
  const toast = useToast()
  const qc = useQueryClient()

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: () => leadService.getAll(),
  })

  const scoreMutation = useMutation({
    mutationFn: (id: string) => leadService.runAiScore(id),
    onMutate: (id) => setScoringId(id),
    onSuccess: (score, id) => {
      qc.invalidateQueries({ queryKey: ['leads'] })
      setScoringId(null)
      toast.success('AI score complete', `${leads.find(l => l.id === id)?.prospect_name} scored ${score.score}/100 (${score.label})`)
      if (selectedLead?.id === id) {
        setSelectedLead(prev => prev ? { ...prev, ai_score: score } : null)
      }
    },
    onError: () => { setScoringId(null); toast.error('Scoring failed', 'AI service unavailable. Try again.') },
  })

  const kanbanColumns = LEAD_STATUSES.map(status => ({
    id: status,
    label: status,
    color: KANBAN_COLORS[status],
    items: leads.filter(l => l.status === status),
  }))

  const columns: ColumnDef<Lead, unknown>[] = [
    {
      accessorKey: 'prospect_name',
      header: 'Prospect',
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.original.prospect_name}</p>
          <p className="text-[11px] text-[#64748B]">{row.original.prospect_email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 110,
      cell: ({ getValue }) => <StatusBadge type="lead" value={getValue() as string} />,
    },
    {
      accessorKey: 'policy_interest',
      header: 'Interest',
      cell: ({ getValue }) => <span className="text-[13px] text-[#64748B]">{(getValue() as string) ?? '—'}</span>,
    },
    {
      accessorKey: 'estimated_value',
      header: 'Est. value',
      size: 110,
      cell: ({ getValue }) => {
        const v = getValue() as number | undefined
        return <span className="text-[13px] font-mono">{v ? formatCurrency(v) : '—'}</span>
      },
    },
    {
      id: 'ai_score',
      header: 'AI score',
      size: 120,
      cell: ({ row }) => {
        const score = row.original.ai_score
        if (!score) return <span className="text-[11px] text-[#CBD2D9]">Not scored</span>
        const color = score.label === 'hot' ? 'text-[#D65A4A]' : score.label === 'warm' ? 'text-[#C9A227]' : 'text-[#64748B]'
        return (
          <span className={`text-[13px] font-mono font-medium ${color}`}>
            {score.score}/100 · {score.label}
          </span>
        )
      },
    },
    {
      accessorKey: 'assigned_to',
      header: 'Agent',
      size: 130,
      cell: ({ getValue }) => {
        const agent = MOCK_USERS.find(u => u.id === getValue())
        return <span className="text-[13px] text-[#64748B]">{agent?.name ?? '—'}</span>
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Created',
      size: 110,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{formatTimeAgo(getValue() as string)}</span>,
    },
  ]

  const renderKanbanCard = (lead: Lead) => (
    <div
      key={lead.id}
      onClick={() => setSelectedLead(lead)}
      className="bg-white rounded-[6px] border border-[#DDE1E7] p-3 cursor-pointer hover:border-[#C9A227] transition-colors shadow-[0_1px_3px_rgba(11,31,58,0.04)]"
    >
      <p className="text-[13px] font-medium text-[#0B1F3A] mb-0.5">{lead.prospect_name}</p>
      <p className="text-[11px] text-[#64748B] mb-2">{lead.policy_interest ?? lead.prospect_email}</p>
      <div className="flex items-center justify-between">
        {lead.estimated_value && (
          <span className="text-[11px] font-mono text-[#64748B]">{formatCurrency(lead.estimated_value)}</span>
        )}
        {lead.ai_score ? (
          <span className={`text-[11px] font-mono font-medium ${lead.ai_score.label === 'hot' ? 'text-[#D65A4A]' : lead.ai_score.label === 'warm' ? 'text-[#C9A227]' : 'text-[#64748B]'}`}>
            {lead.ai_score.score}/100
          </span>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); scoreMutation.mutate(lead.id) }}
            disabled={scoringId === lead.id}
            className="text-[10px] text-[#1F3A5F] hover:text-[#C9A227] transition-colors flex items-center gap-0.5"
          >
            {scoringId === lead.id ? <Loader size={10} className="animate-spin" /> : <Sparkles size={10} />}
            Score
          </button>
        )}
      </div>
    </div>
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Leads</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{leads.length} leads across all stages</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex border border-[#DDE1E7] rounded-[6px] overflow-hidden">
            <button onClick={() => setView('kanban')} className={`px-3 py-1.5 text-[12px] transition-colors ${view === 'kanban' ? 'bg-[#0B1F3A] text-white' : 'text-[#64748B] hover:bg-[#F3F5F7]'}`}>
              <LayoutGrid size={14} />
            </button>
            <button onClick={() => setView('table')} className={`px-3 py-1.5 text-[12px] transition-colors ${view === 'table' ? 'bg-[#0B1F3A] text-white' : 'text-[#64748B] hover:bg-[#F3F5F7]'}`}>
              <List size={14} />
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[13px] font-medium rounded-[6px] transition-colors">
            <Plus size={14} />
            Add lead
          </button>
        </div>
      </div>

      {view === 'kanban' ? (
        isLoading ? (
          <div className="flex gap-4">{Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[260px] animate-pulse">
              <div className="h-4 w-20 bg-[#E9EEF4] rounded mb-3" />
              {Array.from({ length: 2 }).map((_, j) => <div key={j} className="h-20 bg-[#E9EEF4] rounded mb-2" />)}
            </div>
          ))}</div>
        ) : (
          <KanbanBoard columns={kanbanColumns} renderCard={renderKanbanCard} />
        )
      ) : (
        <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
          <DataTable
            data={leads}
            columns={columns}
            loading={isLoading}
            onRowClick={setSelectedLead}
            emptyTitle="No leads yet"
            emptyDescription="Leads will appear here once added. Use the Kanban view to manage them by stage."
          />
        </div>
      )}

      {/* Lead detail drawer */}
      <Drawer
        open={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        title={selectedLead?.prospect_name ?? ''}
        subtitle={selectedLead?.prospect_email}
        width="max-w-lg"
      >
        {selectedLead && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <StatusBadge type="lead" value={selectedLead.status} size="md" />
              <button
                onClick={() => scoreMutation.mutate(selectedLead.id)}
                disabled={scoringId === selectedLead.id}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[12px] font-medium rounded-[6px] transition-colors disabled:opacity-60"
              >
                {scoringId === selectedLead.id ? <Loader size={12} className="animate-spin" /> : <Sparkles size={12} />}
                Run AI scoring
              </button>
            </div>

            {selectedLead.ai_score && (
              <div className="bg-[#FFF8E6] border border-[#C9A227]/20 rounded-[6px] p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[12px] font-semibold text-[#8B6914] flex items-center gap-1.5"><Sparkles size={11} /> AI Score</p>
                  <span className={`text-[22px] font-display font-bold ${selectedLead.ai_score.label === 'hot' ? 'text-[#D65A4A]' : selectedLead.ai_score.label === 'warm' ? 'text-[#C9A227]' : 'text-[#64748B]'}`}>
                    {selectedLead.ai_score.score}/100
                  </span>
                </div>
                <p className="text-[12px] text-[#64748B] leading-relaxed">{selectedLead.ai_score.reasoning}</p>
                <p className="text-[10px] text-[#CBD2D9] mt-2 font-mono">Scored {formatTimeAgo(selectedLead.ai_score.scored_at)}</p>
              </div>
            )}

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-3">Details</h4>
              <dl className="flex flex-col gap-2.5">
                {[
                  { label: 'Email', value: selectedLead.prospect_email },
                  { label: 'Phone', value: selectedLead.prospect_phone ?? '—' },
                  { label: 'Source', value: selectedLead.source },
                  { label: 'Channel', value: selectedLead.channel },
                  { label: 'Interest', value: selectedLead.policy_interest ?? '—' },
                  { label: 'Est. value', value: selectedLead.estimated_value ? formatCurrency(selectedLead.estimated_value) : '—' },
                  { label: 'Agent', value: MOCK_USERS.find(u => u.id === selectedLead.assigned_to)?.name ?? '—' },
                  { label: 'Follow up', value: selectedLead.follow_up_date ? new Date(selectedLead.follow_up_date).toLocaleDateString() : '—' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <dt className="text-[12px] text-[#64748B] w-20 flex-shrink-0">{label}</dt>
                    <dd className="text-[13px] text-[#11202E] capitalize">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {selectedLead.notes && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">Notes</h4>
                <p className="text-[13px] text-[#64748B] leading-relaxed">{selectedLead.notes}</p>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  )
}
