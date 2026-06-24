import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { useAuth } from '@/hooks/useAuth'
import { commissionService } from '@/services/commissionService'
import type { Commission } from '@/mocks'
import { MOCK_USERS, MOCK_DEALS } from '@/mocks'
import { formatCurrency, formatDate } from '@/lib/formatters'

const CHART_DATA = [
  { month: 'Jan', amount: 18500 },
  { month: 'Feb', amount: 24200 },
  { month: 'Mar', amount: 19800 },
  { month: 'Apr', amount: 31400 },
  { month: 'May', amount: 28900 },
  { month: 'Jun', amount: 52400 },
]

export function CommissionsPage() {
  const { user, isAgent } = useAuth()
  const [statusFilter, setStatusFilter] = useState('')
  const [periodFilter, setPeriodFilter] = useState('')

  const { data: commissions = [], isLoading } = useQuery({
    queryKey: ['commissions', isAgent ? user?.id : undefined, statusFilter, periodFilter],
    queryFn: () => commissionService.getAll({
      agent_id: isAgent ? user?.id : undefined,
      status: statusFilter || undefined,
      period: periodFilter || undefined,
    }),
  })

  const totalPaid = commissions.filter(c => c.status === 'paid').reduce((s, c) => s + c.amount, 0)
  const totalPending = commissions.filter(c => c.status === 'pending' || c.status === 'approved').reduce((s, c) => s + c.amount, 0)
  const totalDisputed = commissions.filter(c => c.status === 'disputed').reduce((s, c) => s + c.amount, 0)

  const columns: ColumnDef<Commission, unknown>[] = [
    {
      accessorKey: 'deal_id',
      header: 'Policy',
      cell: ({ getValue }) => {
        const deal = MOCK_DEALS.find(d => d.id === getValue())
        return (
          <div>
            <p className="text-[12px] font-mono text-[#0B1F3A]">{deal?.policy_number ?? getValue() as string}</p>
            <p className="text-[11px] text-[#64748B]">{deal?.policy_type ?? '—'}</p>
          </div>
        )
      },
    },
    {
      accessorKey: 'agent_id',
      header: 'Agent',
      size: 140,
      cell: ({ getValue }) => {
        const agent = MOCK_USERS.find(u => u.id === getValue())
        return <span className="text-[13px] text-[#64748B]">{agent?.name ?? '—'}</span>
      },
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      size: 120,
      cell: ({ getValue }) => <span className="text-[14px] font-display font-semibold text-[#C9A227]">{formatCurrency(getValue() as number)}</span>,
    },
    {
      accessorKey: 'rate',
      header: 'Rate',
      size: 80,
      cell: ({ getValue }) => <span className="text-[13px] font-mono text-[#64748B]">{((getValue() as number) * 100).toFixed(1)}%</span>,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 110,
      cell: ({ getValue }) => <StatusBadge type="commission" value={getValue() as string} />,
    },
    {
      accessorKey: 'period',
      header: 'Period',
      size: 100,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{getValue() as string}</span>,
    },
    {
      accessorKey: 'paid_at',
      header: 'Paid',
      size: 110,
      cell: ({ getValue }) => {
        const v = getValue() as string | undefined
        return <span className="text-[12px] font-mono text-[#64748B]">{v ? formatDate(v) : '—'}</span>
      },
    },
    {
      accessorKey: 'notes',
      header: 'Notes',
      cell: ({ getValue }) => {
        const v = getValue() as string | undefined
        return <span className="text-[12px] text-[#64748B] italic">{v ?? ''}</span>
      },
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Commissions</h1>
        <p className="text-[13px] text-[#64748B] mt-0.5">
          {isAgent ? 'Your commission ledger' : 'All agent commissions'}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total paid', value: formatCurrency(totalPaid), color: 'text-[#1F8A5F]', border: 'border-l-[#1F8A5F]' },
          { label: 'Pending / approved', value: formatCurrency(totalPending), color: 'text-[#C9A227]', border: 'border-l-[#C9A227]' },
          { label: 'Disputed', value: formatCurrency(totalDisputed), color: 'text-[#D65A4A]', border: 'border-l-[#D65A4A]' },
        ].map((s) => (
          <div key={s.label} className={`bg-white rounded-[6px] p-4 shadow-[0_1px_3px_rgba(11,31,58,0.06)] border-l-[3px] ${s.border}`}>
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#64748B] mb-1">{s.label}</p>
            <p className={`font-display text-[24px] font-semibold leading-none ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5 mb-6">
        <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Commission earnings (2026)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={CHART_DATA} barSize={32}>
            <CartesianGrid vertical={false} stroke="#DDE1E7" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              formatter={(v) => [typeof v === 'number' ? formatCurrency(v) : String(v ?? ''), 'Commission']}
              contentStyle={{ border: '1px solid #DDE1E7', borderRadius: '6px', fontSize: '12px' }}
            />
            <Bar dataKey="amount" fill="#C9A227" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] flex-1">Commission ledger</h2>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="paid">Paid</option>
            <option value="disputed">Disputed</option>
          </select>
          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All periods</option>
            {['2026-Q3', '2026-Q2', '2026-Q1', '2025-Q4', '2025-Q3', '2025-Q2', '2025-Q1', '2024-Q4'].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <DataTable
          data={commissions}
          columns={columns}
          loading={isLoading}
          emptyTitle="No commissions found"
          emptyDescription="Commission entries will appear here once policies are bound and commissions are calculated."
        />
      </div>
    </div>
  )
}
