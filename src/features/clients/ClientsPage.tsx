import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Search, Plus, Users } from 'lucide-react'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { clientService } from '@/services/clientService'
import { dealService } from '@/services/dealService'
import { communicationService } from '@/services/communicationService'
import { documentService } from '@/services/documentService'
import type { Client } from '@/mocks'
import { formatDate, formatCurrency } from '@/lib/formatters'
import { MOCK_USERS } from '@/mocks'

export function ClientsPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [kycFilter, setKycFilter] = useState('')

  const { data: clients = [], isLoading } = useQuery({
    queryKey: ['clients', search, kycFilter],
    queryFn: () => clientService.getAll({ search: search || undefined, kyc_status: kycFilter || undefined }),
  })

  const columns: ColumnDef<Client, unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Client',
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.original.name}</p>
          <p className="text-[11px] text-[#64748B]">{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'type',
      header: 'Type',
      size: 100,
      cell: ({ getValue }) => (
        <span className="capitalize text-[13px] text-[#64748B]">{getValue() as string}</span>
      ),
    },
    {
      accessorKey: 'kyc_status',
      header: 'KYC',
      size: 110,
      cell: ({ getValue }) => <StatusBadge type="kyc" value={getValue() as string} />,
    },
    {
      accessorKey: 'source',
      header: 'Source',
      size: 110,
      cell: ({ getValue }) => (
        <span className="capitalize text-[13px] text-[#64748B]">{(getValue() as string).replace('_', ' ')}</span>
      ),
    },
    {
      accessorKey: 'assigned_agent_id',
      header: 'Agent',
      size: 140,
      cell: ({ getValue }) => {
        const agent = MOCK_USERS.find(u => u.id === getValue())
        return <span className="text-[13px] text-[#64748B]">{agent?.name ?? '—'}</span>
      },
    },
    {
      accessorKey: 'risk_score',
      header: 'Risk',
      size: 80,
      cell: ({ getValue }) => {
        const score = getValue() as number | undefined
        if (!score) return <span className="text-[#CBD2D9]">—</span>
        const color = score >= 70 ? 'text-[#1F8A5F]' : score >= 50 ? 'text-[#8B6914]' : 'text-[#D65A4A]'
        return <span className={`font-mono text-[13px] font-medium ${color}`}>{score}</span>
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Added',
      size: 110,
      cell: ({ getValue }) => (
        <span className="text-[12px] font-mono text-[#64748B]">{formatDate(getValue() as string)}</span>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Clients</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{clients.length} client{clients.length !== 1 ? 's' : ''} in your portfolio</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[13px] font-medium rounded-[6px] transition-colors">
          <Plus size={14} />
          Add client
        </button>
      </div>

      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        {/* Filters */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#CBD2D9]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email…"
              className="w-full pl-8 pr-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] transition-colors"
            />
          </div>
          <select
            value={kycFilter}
            onChange={(e) => setKycFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B] transition-colors"
          >
            <option value="">All KYC statuses</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
            <option value="expired">Expired</option>
          </select>
        </div>

        <DataTable
          data={clients}
          columns={columns}
          loading={isLoading}
          onRowClick={(c) => navigate(`/clients/${c.id}`)}
          emptyTitle="No clients found"
          emptyDescription="Clients will appear here once added. Use the filter or add a new client to get started."
        />
      </div>
    </div>
  )
}

export function ClientDetailPage() {
  const navigate = useNavigate()
  const id = window.location.pathname.split('/').pop() ?? ''
  const [activeTab, setActiveTab] = useState<'overview' | 'policies' | 'comms' | 'docs' | 'ai'>('overview')

  const { data: client, isLoading } = useQuery({
    queryKey: ['client', id],
    queryFn: () => clientService.getById(id),
  })

  const { data: deals = [] } = useQuery({
    queryKey: ['deals', 'client', id],
    queryFn: () => dealService.getAll({ client_id: id }),
  })

  const { data: comms = [] } = useQuery({
    queryKey: ['comms', 'client', id],
    queryFn: () => communicationService.getAll({ client_id: id }),
  })

  const { data: docs = [] } = useQuery({
    queryKey: ['docs', 'client', id],
    queryFn: () => documentService.getAll({ client_id: id }),
  })

  if (isLoading) return <div className="p-6 animate-pulse"><div className="h-8 w-48 bg-[#E9EEF4] rounded mb-4" /><div className="h-64 bg-[#E9EEF4] rounded" /></div>
  if (!client) return <div className="p-6"><EmptyState title="Client not found" description="This client does not exist or was removed." /></div>

  const agent = MOCK_USERS.find(u => u.id === client.assigned_agent_id)
  const tabs = [
    { id: 'overview' as const, label: 'Overview' },
    { id: 'policies' as const, label: `Policies (${deals.length})` },
    { id: 'comms' as const, label: `Communications (${comms.length})` },
    { id: 'docs' as const, label: `Documents (${docs.length})` },
    { id: 'ai' as const, label: 'AI Insights' },
  ]

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[12px] text-[#64748B] mb-4">
        <button onClick={() => navigate('/clients')} className="hover:text-[#0B1F3A] transition-colors">Clients</button>
        <span>/</span>
        <span className="text-[#0B1F3A]">{client.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-start gap-5 mb-6">
        <div className="w-12 h-12 bg-[#0B1F3A] rounded-[6px] flex items-center justify-center flex-shrink-0">
          <Users size={20} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">{client.name}</h1>
            <StatusBadge type="kyc" value={client.kyc_status} size="md" />
          </div>
          <div className="flex items-center gap-4 mt-1 flex-wrap">
            <span className="text-[13px] text-[#64748B]">{client.email}</span>
            <span className="text-[13px] text-[#64748B]">{client.phone}</span>
            <span className="text-[13px] text-[#64748B] capitalize">{client.type}</span>
            {agent && <span className="text-[13px] text-[#64748B]">Agent: {agent.name}</span>}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          {client.risk_score !== undefined && (
            <div>
              <p className="text-[11px] text-[#64748B] uppercase tracking-wider mb-0.5">Risk Score</p>
              <p className={`font-display text-[28px] font-bold leading-none ${client.risk_score >= 70 ? 'text-[#1F8A5F]' : client.risk_score >= 50 ? 'text-[#C9A227]' : 'text-[#D65A4A]'}`}>
                {client.risk_score}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-[#DDE1E7] mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors -mb-px ${
              activeTab === t.id
                ? 'border-[#C9A227] text-[#0B1F3A]'
                : 'border-transparent text-[#64748B] hover:text-[#0B1F3A]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B] mb-3">Contact information</h3>
              <dl className="flex flex-col gap-2.5">
                {[
                  { label: 'Email', value: client.email },
                  { label: 'Phone', value: client.phone },
                  { label: 'Type', value: client.type },
                  { label: 'Source', value: client.source?.replace('_', ' ') },
                  { label: 'KYC status', value: <StatusBadge type="kyc" value={client.kyc_status} /> },
                  { label: 'Agent', value: agent?.name ?? '—' },
                  { label: 'Added', value: formatDate(client.created_at) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <dt className="text-[12px] text-[#64748B] w-24 flex-shrink-0">{label}</dt>
                    <dd className="text-[13px] text-[#11202E] capitalize">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B] mb-3">Policy summary</h3>
              <div className="flex flex-col gap-2">
                {deals.slice(0, 5).map(d => (
                  <div key={d.id} className="flex items-center justify-between py-2 border-b border-[#DDE1E7] last:border-0">
                    <div>
                      <p className="text-[13px] font-medium text-[#0B1F3A]">{d.policy_type}</p>
                      <p className="text-[11px] font-mono text-[#64748B]">{d.policy_number}</p>
                    </div>
                    <StatusBadge type="policy" value={d.stage} />
                  </div>
                ))}
                {deals.length === 0 && <p className="text-[13px] text-[#64748B]">No policies yet.</p>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'policies' && (
          <div className="flex flex-col gap-3">
            {deals.length === 0 ? (
              <EmptyState title="No policies yet" description="Policies linked to this client will appear here once created." />
            ) : (
              deals.map(d => (
                <div key={d.id} className="border border-[#DDE1E7] rounded-[6px] p-4 hover:border-[#C9A227] transition-colors cursor-pointer" onClick={() => navigate(`/policies/${d.id}`)}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-[#0B1F3A]">{d.policy_type}</p>
                    <StatusBadge type="policy" value={d.stage} />
                  </div>
                  <div className="flex gap-6 text-[12px] text-[#64748B]">
                    <span className="font-mono">{d.policy_number}</span>
                    <span>{d.insurer}</span>
                    <span className="font-mono">{formatCurrency(d.premium_annual)}/yr</span>
                    {d.renewal_date && <span>Renewal: {formatDate(d.renewal_date)}</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'comms' && (
          <div className="flex flex-col gap-3">
            {comms.length === 0 ? (
              <EmptyState title="No communications yet" description="Communications with this client will appear here once logged." />
            ) : (
              comms.map(c => (
                <div key={c.id} className="border-b border-[#DDE1E7] pb-3 last:border-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B] capitalize">{c.channel}</span>
                        <span className="text-[11px] text-[#CBD2D9]">·</span>
                        <span className="text-[11px] text-[#64748B] capitalize">{c.direction}</span>
                      </div>
                      {c.subject && <p className="text-[13px] font-medium text-[#0B1F3A]">{c.subject}</p>}
                      <p className="text-[12px] text-[#64748B] mt-0.5 line-clamp-2">{c.content}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[11px] font-mono text-[#CBD2D9]">{formatDate(c.created_at)}</p>
                      {c.sentiment_score !== undefined && (
                        <p className={`text-[11px] mt-0.5 ${c.sentiment_score >= 0.7 ? 'text-[#1F8A5F]' : c.sentiment_score <= 0.4 ? 'text-[#D65A4A]' : 'text-[#64748B]'}`}>
                          Sentiment {Math.round(c.sentiment_score * 100)}%
                        </p>
                      )}
                    </div>
                  </div>
                  {c.ai_summary && (
                    <div className="mt-2 px-3 py-2 bg-[#F8FAFC] rounded-[4px] border-l-2 border-[#C9A227]">
                      <p className="text-[11px] text-[#64748B]"><span className="font-medium text-[#C9A227]">AI:</span> {c.ai_summary}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="flex flex-col gap-2">
            {docs.length === 0 ? (
              <EmptyState title="No documents yet" description="Documents linked to this client will appear here once uploaded." />
            ) : (
              docs.map(d => (
                <div key={d.id} className="flex items-center gap-3 py-3 border-b border-[#DDE1E7] last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[#0B1F3A] truncate">{d.name}</p>
                    <p className="text-[11px] text-[#64748B] capitalize">{d.type.replace(/_/g, ' ')} · {d.file_size_kb}KB</p>
                  </div>
                  <StatusBadge type="generic" value={d.signed ? 'verified' : 'pending'} />
                  <span className="text-[11px] font-mono text-[#CBD2D9]">{formatDate(d.created_at)}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'ai' && <ClientAiInsights client={client} comms={comms} />}
      </div>
    </div>
  )
}

function ClientAiInsights({ client, comms }: { client: Client; comms: import('@/mocks').Communication[] }) {
  const avgSentiment = comms.length > 0
    ? comms.filter(c => c.sentiment_score !== undefined).reduce((s, c) => s + (c.sentiment_score ?? 0), 0) / comms.filter(c => c.sentiment_score !== undefined).length
    : undefined

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#F8FAFC] rounded-[6px] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">Relationship health</p>
          <p className={`text-[22px] font-display font-bold ${avgSentiment !== undefined ? (avgSentiment >= 0.7 ? 'text-[#1F8A5F]' : avgSentiment <= 0.4 ? 'text-[#D65A4A]' : 'text-[#C9A227]') : 'text-[#CBD2D9]'}`}>
            {avgSentiment !== undefined ? (avgSentiment >= 0.7 ? 'Positive' : avgSentiment <= 0.4 ? 'At risk' : 'Neutral') : 'No data'}
          </p>
          {avgSentiment !== undefined && <p className="text-[12px] text-[#64748B]">Avg. sentiment: {Math.round(avgSentiment * 100)}%</p>}
        </div>
        <div className="bg-[#F8FAFC] rounded-[6px] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">Risk score</p>
          <p className={`text-[22px] font-display font-bold ${(client.risk_score ?? 50) >= 70 ? 'text-[#1F8A5F]' : (client.risk_score ?? 50) >= 50 ? 'text-[#C9A227]' : 'text-[#D65A4A]'}`}>
            {client.risk_score ?? '—'}
          </p>
          <p className="text-[12px] text-[#64748B]">AI-calculated profile score</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-[6px] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">Interactions</p>
          <p className="text-[22px] font-display font-bold text-[#0B1F3A]">{comms.length}</p>
          <p className="text-[12px] text-[#64748B]">Total communications logged</p>
        </div>
      </div>

      <div className="bg-[#FFF8E6] border border-[#C9A227]/20 rounded-[6px] p-4">
        <p className="text-[12px] font-semibold text-[#8B6914] mb-2 flex items-center gap-1.5">
          <span>✦</span> AI Summary
        </p>
        <p className="text-[13px] text-[#64748B] leading-relaxed">
          {client.name} is a {client.type === 'business' ? 'business' : 'personal'} client acquired via {client.source?.replace('_', ' ')}.
          KYC status is <strong>{client.kyc_status}</strong>.
          {comms.length > 0
            ? ` Communication history shows ${comms.length} interactions with an average sentiment of ${avgSentiment !== undefined ? Math.round(avgSentiment * 100) + '%' : 'N/A'}.`
            : ' No communication history recorded.'
          }
          {client.risk_score !== undefined && ` Overall risk score: ${client.risk_score}/100${client.risk_score < 50 ? ' — flag for review.' : '.'}`}
        </p>
      </div>
    </div>
  )
}
