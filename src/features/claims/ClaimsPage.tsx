// NOTE: Claims are a derived view of deals with status="claim".
// All data comes from GET /deals?status=claim.
// Swap to GET /claims when a dedicated backend endpoint is added — change dealService.getClaims() to claimsService.getAll().

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { dealService } from '@/services/dealService'
import type { Deal } from '@/mocks'
import { MOCK_CLIENTS } from '@/mocks'
import { formatCurrency, formatDate } from '@/lib/formatters'

export function ClaimsPage() {
  const navigate = useNavigate()
  const [statusFilter, setStatusFilter] = useState('')

  const { data: claims = [], isLoading } = useQuery({
    queryKey: ['claims'],
    queryFn: () => dealService.getClaims(),
  })

  const filtered = statusFilter ? claims.filter(c => c.claim_status === statusFilter) : claims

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
      accessorKey: 'claim_status',
      header: 'Claim status',
      size: 130,
      cell: ({ getValue }) => <StatusBadge type="claim" value={(getValue() as string) ?? 'filed'} />,
    },
    {
      accessorKey: 'claim_amount',
      header: 'Claim amount',
      size: 140,
      cell: ({ getValue }) => {
        const v = getValue() as number | undefined
        return <span className="text-[13px] font-mono font-medium text-[#D65A4A]">{v ? formatCurrency(v) : '—'}</span>
      },
    },
    {
      accessorKey: 'settlement_amount',
      header: 'Settlement',
      size: 130,
      cell: ({ getValue }) => {
        const v = getValue() as number | undefined
        return <span className="text-[13px] font-mono text-[#1F8A5F]">{v ? formatCurrency(v) : '—'}</span>
      },
    },
    {
      accessorKey: 'value',
      header: 'Policy value',
      size: 130,
      cell: ({ getValue }) => <span className="text-[13px] font-mono text-[#64748B]">{formatCurrency(getValue() as number)}</span>,
    },
    {
      accessorKey: 'updated_at',
      header: 'Last update',
      size: 120,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{formatDate(getValue() as string)}</span>,
    },
  ]

  const totalClaimed = claims.reduce((s, c) => s + (c.claim_amount ?? 0), 0)
  const totalSettled = claims.reduce((s, c) => s + (c.settlement_amount ?? 0), 0)

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Claims</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{claims.length} active claim{claims.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total claims', value: claims.length, icon: <AlertTriangle size={14} />, alert: true },
          { label: 'Total claimed', value: formatCurrency(totalClaimed), icon: null, alert: true },
          { label: 'Total settled', value: formatCurrency(totalSettled), icon: null },
        ].map((s) => (
          <div key={s.label} className={`bg-white rounded-[6px] p-4 shadow-[0_1px_3px_rgba(11,31,58,0.06)] border-l-[3px] ${s.alert ? 'border-l-[#D65A4A]' : 'border-l-[#1F8A5F]'}`}>
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#64748B] mb-1">{s.label}</p>
            <p className={`font-display text-[22px] font-semibold leading-none ${s.alert ? 'text-[#D65A4A]' : 'text-[#1F8A5F]'}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        <div className="flex items-center gap-3 mb-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All statuses</option>
            <option value="filed">Filed</option>
            <option value="under_review">Under review</option>
            <option value="approved">Approved</option>
            <option value="denied">Denied</option>
            <option value="settled">Settled</option>
          </select>
        </div>

        <DataTable
          data={filtered}
          columns={columns}
          loading={isLoading}
          onRowClick={(d) => navigate(`/policies/${d.id}`)}
          emptyTitle="No claims filed"
          emptyDescription="Claims will appear here once filed against active policies. Claims are filtered from the policy pipeline."
        />
      </div>
    </div>
  )
}
