import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { LayoutGrid, List, Plus, Shield, ArrowLeft } from 'lucide-react'
import { KanbanBoard } from '@/components/shared/KanbanBoard'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { LifecycleRing } from '@/components/shared/LifecycleRing'
import { RenewalCountdown } from '@/components/shared/RenewalCountdown'
import { EmptyState } from '@/components/shared/EmptyState'
import { useToast } from '@/components/shared/Toast'
import { dealService } from '@/services/dealService'
import type { Deal } from '@/mocks'
import { LIFECYCLE_STAGES, LIFECYCLE_COLORS } from '@/lib/constants'
import type { LifecycleStage } from '@/lib/constants'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { MOCK_CLIENTS, MOCK_USERS, MOCK_COMMISSIONS } from '@/mocks'

export function PoliciesPage() {
  const navigate = useNavigate()
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  const [stageFilter, setStageFilter] = useState('')
  const toast = useToast()
  const qc = useQueryClient()

  const { data: deals = [], isLoading } = useQuery({
    queryKey: ['deals'],
    queryFn: () => dealService.getAll(),
  })

  const stageMutation = useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: LifecycleStage }) => dealService.updateStage(id, stage),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['deals'] }); toast.success('Stage updated') },
    onError: () => toast.error('Update failed'),
  })

  const filtered = stageFilter ? deals.filter(d => d.stage === stageFilter) : deals

  const kanbanColumns = LIFECYCLE_STAGES.map(stage => ({
    id: stage,
    label: stage,
    color: LIFECYCLE_COLORS[stage],
    items: deals.filter(d => d.stage === stage),
  }))

  const columns: ColumnDef<Deal, unknown>[] = [
    {
      accessorKey: 'policy_number',
      header: 'Policy #',
      size: 150,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{getValue() as string}</span>,
    },
    {
      id: 'client',
      header: 'Client',
      cell: ({ row }) => {
        const client = MOCK_CLIENTS.find(c => c.id === row.original.client_id)
        return (
          <div>
            <p className="font-medium text-[#0B1F3A]">{client?.name ?? '—'}</p>
            <p className="text-[11px] text-[#64748B]">{row.original.policy_type}</p>
          </div>
        )
      },
    },
    {
      accessorKey: 'stage',
      header: 'Stage',
      size: 130,
      cell: ({ getValue }) => <StatusBadge type="policy" value={getValue() as string} />,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 90,
      cell: ({ getValue }) => <StatusBadge type="policy" value={getValue() as string} />,
    },
    {
      accessorKey: 'value',
      header: 'Coverage value',
      size: 140,
      cell: ({ getValue }) => <span className="text-[13px] font-mono">{formatCurrency(getValue() as number)}</span>,
    },
    {
      accessorKey: 'premium_annual',
      header: 'Annual premium',
      size: 140,
      cell: ({ getValue }) => <span className="text-[13px] font-mono">{formatCurrency(getValue() as number)}</span>,
    },
    {
      accessorKey: 'renewal_date',
      header: 'Renewal',
      size: 130,
      cell: ({ getValue }) => {
        const d = getValue() as string | undefined
        return d ? <RenewalCountdown date={d} /> : <span className="text-[#CBD2D9]">—</span>
      },
    },
  ]

  const renderKanbanCard = (deal: Deal) => {
    const client = MOCK_CLIENTS.find(c => c.id === deal.client_id)
    return (
      <div
        key={deal.id}
        onClick={() => navigate(`/policies/${deal.id}`)}
        className="bg-white rounded-[6px] border border-[#DDE1E7] p-3 cursor-pointer hover:border-[#C9A227] transition-colors shadow-[0_1px_3px_rgba(11,31,58,0.04)]"
      >
        <p className="text-[13px] font-medium text-[#0B1F3A] mb-0.5">{client?.name ?? '—'}</p>
        <p className="text-[11px] text-[#64748B] mb-2">{deal.policy_type}</p>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#64748B]">{formatCurrency(deal.premium_annual)}/yr</span>
          <StatusBadge type="policy" value={deal.status} />
        </div>
        {deal.renewal_date && (
          <div className="mt-2"><RenewalCountdown date={deal.renewal_date} /></div>
        )}
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Policies</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{deals.length} policies across all lifecycle stages</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All stages</option>
            {LIFECYCLE_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="flex border border-[#DDE1E7] rounded-[6px] overflow-hidden">
            <button onClick={() => setView('kanban')} className={`px-3 py-1.5 transition-colors ${view === 'kanban' ? 'bg-[#0B1F3A] text-white' : 'text-[#64748B] hover:bg-[#F3F5F7]'}`}>
              <LayoutGrid size={14} />
            </button>
            <button onClick={() => setView('table')} className={`px-3 py-1.5 transition-colors ${view === 'table' ? 'bg-[#0B1F3A] text-white' : 'text-[#64748B] hover:bg-[#F3F5F7]'}`}>
              <List size={14} />
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[13px] font-medium rounded-[6px] transition-colors">
            <Plus size={14} />
            New policy
          </button>
        </div>
      </div>

      {view === 'kanban' ? (
        isLoading ? (
          <div className="flex gap-4">{Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[260px] animate-pulse">
              <div className="h-4 w-20 bg-[#E9EEF4] rounded mb-3" />
              {Array.from({ length: 3 }).map((_, j) => <div key={j} className="h-24 bg-[#E9EEF4] rounded mb-2" />)}
            </div>
          ))}</div>
        ) : (
          <KanbanBoard columns={kanbanColumns} renderCard={renderKanbanCard} />
        )
      ) : (
        <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
          <DataTable
            data={filtered}
            columns={columns}
            loading={isLoading}
            onRowClick={(d) => navigate(`/policies/${d.id}`)}
            emptyTitle="No policies found"
            emptyDescription="Policies will appear here once created."
          />
        </div>
      )}
    </div>
  )
}

export function PolicyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const toast = useToast()
  const qc = useQueryClient()

  const { data: deal, isLoading } = useQuery({
    queryKey: ['deal', id],
    queryFn: () => dealService.getById(id ?? ''),
  })

  const stageMutation = useMutation({
    mutationFn: (stage: LifecycleStage) => dealService.updateStage(id ?? '', stage),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['deal', id] }); toast.success('Stage updated') },
  })

  if (isLoading) return <div className="p-6 animate-pulse"><div className="h-8 w-64 bg-[#E9EEF4] rounded mb-4" /><div className="h-64 bg-[#E9EEF4] rounded" /></div>
  if (!deal) return <div className="p-6"><EmptyState title="Policy not found" description="This policy does not exist or was removed." /></div>

  const client = MOCK_CLIENTS.find(c => c.id === deal.client_id)
  const agent = MOCK_USERS.find(u => u.id === deal.agent_id)
  const commission = MOCK_COMMISSIONS.find(c => c.deal_id === deal.id)

  return (
    <div className="p-6 max-w-[1200px]">
      <button onClick={() => navigate('/policies')} className="flex items-center gap-1.5 text-[13px] text-[#64748B] hover:text-[#0B1F3A] transition-colors mb-4">
        <ArrowLeft size={14} />
        Back to Policies
      </button>

      {/* Header */}
      <div className="flex items-start gap-5 mb-6">
        <div className="w-12 h-12 bg-[#1F3A5F] rounded-[6px] flex items-center justify-center flex-shrink-0">
          <Shield size={20} className="text-[#C9A227]" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">{deal.policy_type}</h1>
            <StatusBadge type="policy" value={deal.status} size="md" />
          </div>
          <div className="flex items-center gap-4 mt-1 flex-wrap">
            <span className="text-[13px] font-mono text-[#64748B]">{deal.policy_number}</span>
            <span className="text-[13px] text-[#64748B]">{deal.insurer}</span>
            {client && <span className="text-[13px] text-[#64748B]">Client: {client.name}</span>}
            {agent && <span className="text-[13px] text-[#64748B]">Agent: {agent.name}</span>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lifecycle Ring */}
        <div className="lg:col-span-1 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Policy lifecycle</h2>
          <LifecycleRing activeStage={deal.stage} size={140} />
          <div className="mt-4 pt-4 border-t border-[#DDE1E7]">
            <p className="text-[11px] text-[#64748B] mb-2">Move to stage:</p>
            <div className="flex flex-wrap gap-1.5">
              {LIFECYCLE_STAGES.filter(s => s !== deal.stage).map(s => (
                <button
                  key={s}
                  onClick={() => stageMutation.mutate(s)}
                  className="px-2.5 py-1 text-[11px] font-medium border border-[#DDE1E7] rounded-[4px] hover:border-[#C9A227] hover:text-[#C9A227] text-[#64748B] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Policy details</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {[
              { label: 'Coverage value', value: formatCurrency(deal.value) },
              { label: 'Annual premium', value: formatCurrency(deal.premium_annual) },
              { label: 'Probability', value: `${deal.probability}%` },
              { label: 'Currency', value: deal.currency },
              { label: 'Insurer', value: deal.insurer },
              { label: 'Expected close', value: formatDate(deal.expected_close_date) },
              { label: 'Renewal date', value: deal.renewal_date ? formatDate(deal.renewal_date) : '—' },
              { label: 'Policy type', value: deal.policy_type },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[11px] text-[#64748B] mb-0.5">{label}</p>
                <p className="text-[14px] font-medium text-[#0B1F3A] font-mono">{value}</p>
              </div>
            ))}
          </div>

          {deal.renewal_date && (
            <div className="mt-4 pt-4 border-t border-[#DDE1E7] flex items-center gap-3">
              <p className="text-[13px] text-[#64748B]">Time until renewal:</p>
              <RenewalCountdown date={deal.renewal_date} />
            </div>
          )}

          {/* Commission line */}
          {commission && (
            <div className="mt-4 pt-4 border-t border-[#DDE1E7]">
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">Commission</h3>
              <div className="flex items-center gap-4">
                <span className="text-[20px] font-display font-bold text-[#C9A227]">{formatCurrency(commission.amount)}</span>
                <StatusBadge type="commission" value={commission.status} />
                <span className="text-[12px] text-[#64748B]">{(commission.rate * 100).toFixed(1)}% rate · {commission.period}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Claim section */}
      {deal.status === 'claim' && (
        <div className="mt-6 bg-[#FDECEA] border border-[#D65A4A]/20 rounded-[6px] p-5">
          <h2 className="text-[14px] font-semibold text-[#D65A4A] mb-3">Active claim</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-[11px] text-[#64748B] mb-0.5">Claim amount</p>
              <p className="text-[18px] font-display font-bold text-[#D65A4A]">{deal.claim_amount ? formatCurrency(deal.claim_amount) : '—'}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] mb-0.5">Claim status</p>
              <StatusBadge type="claim" value={deal.claim_status ?? 'filed'} size="md" />
            </div>
            {deal.settlement_amount && (
              <div>
                <p className="text-[11px] text-[#64748B] mb-0.5">Settlement</p>
                <p className="text-[18px] font-display font-bold text-[#1F8A5F]">{formatCurrency(deal.settlement_amount)}</p>
              </div>
            )}
          </div>
          {deal.adjuster_notes && (
            <div className="mt-3">
              <p className="text-[11px] text-[#64748B] mb-1">Adjuster notes</p>
              <p className="text-[13px] text-[#11202E] leading-relaxed">{deal.adjuster_notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
