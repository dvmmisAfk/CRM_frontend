import { useQuery } from '@tanstack/react-query'
import { Users, TrendingUp, Shield, DollarSign, AlertTriangle, FileText, Clock } from 'lucide-react'
import { KpiCard } from '@/components/shared/KpiCard'
import { LifecycleRing } from '@/components/shared/LifecycleRing'
import { ActivityFeed } from '@/components/shared/ActivityFeed'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { RenewalCountdown } from '@/components/shared/RenewalCountdown'
import { CardSkeleton } from '@/components/shared/LoadingSkeleton'
import { useAuth } from '@/hooks/useAuth'
import { aiService } from '@/services/aiService'
import { dealService } from '@/services/dealService'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { LIFECYCLE_STAGES } from '@/lib/constants'
import { MOCK_CLIENTS } from '@/mocks'

export function DashboardPage() {
  const { user, isAdmin, isBroker } = useAuth()

  const { data: report, isLoading: reportLoading } = useQuery({
    queryKey: ['dashboard-report'],
    queryFn: aiService.getDashboardReport,
  })

  const { data: deals = [], isLoading: dealsLoading } = useQuery({
    queryKey: ['deals'],
    queryFn: () => dealService.getAll(),
  })

  const stageCounts = LIFECYCLE_STAGES.map(stage => ({
    stage,
    count: deals.filter(d => d.stage === stage).length,
  }))

  const renewalsDue = deals
    .filter(d => d.renewal_date && d.stage !== 'Renewal')
    .map(d => {
      const client = MOCK_CLIENTS.find(c => c.id === d.client_id)
      return { deal: d, client, days: Math.floor((new Date(d.renewal_date!).getTime() - Date.now()) / 86400000) }
    })
    .filter(r => r.days >= 0 && r.days <= 60)
    .sort((a, b) => a.days - b.days)
    .slice(0, 8)

  const atRiskClients = MOCK_CLIENTS.filter(c => c.risk_score !== undefined && c.risk_score < 50).slice(0, 5)

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-[24px] font-semibold text-[#0B1F3A]">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.name.split(' ')[0]}
        </h1>
        <p className="text-[13px] text-[#64748B] mt-0.5">{formatDate(new Date().toISOString())} · {isAdmin ? 'All teams' : isBroker ? 'Your team' : 'Your portfolio'}</p>
      </div>

      {/* KPI Strip */}
      {reportLoading ? (
        <CardSkeleton count={5} />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <KpiCard
            label="New leads today"
            value={report?.new_leads_today ?? 0}
            icon={<TrendingUp size={15} />}
            trend={{ value: '+2 vs yesterday', up: true }}
          />
          <KpiCard
            label="Active policies"
            value={report?.active_policies ?? 0}
            icon={<Shield size={15} />}
          />
          <KpiCard
            label="Renewals (30 days)"
            value={report?.renewals_30_days ?? 0}
            icon={<Clock size={15} />}
            alert={(report?.renewals_30_days ?? 0) > 5}
          />
          <KpiCard
            label="Commission MTD"
            value={formatCurrency(report?.commission_mtd ?? 0)}
            icon={<DollarSign size={15} />}
            accent
            trend={{ value: '+12% vs last month', up: true }}
          />
          <KpiCard
            label="AI-flagged at-risk"
            value={report?.at_risk_clients ?? 0}
            icon={<AlertTriangle size={15} />}
            alert={(report?.at_risk_clients ?? 0) > 0}
            subtext="clients need attention"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Ring */}
        <div className="lg:col-span-1 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[14px] font-semibold text-[#0B1F3A]">Policy Lifecycle</h2>
            <span className="text-[11px] text-[#64748B]">{deals.length} total</span>
          </div>
          {dealsLoading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-6 h-6 border-2 border-[#DDE1E7] border-t-[#C9A227] rounded-full animate-spin" />
            </div>
          ) : (
            <LifecycleRing stageCounts={stageCounts} size={150} />
          )}
        </div>

        {/* Renewals due */}
        <div className="lg:col-span-2 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[14px] font-semibold text-[#0B1F3A]">Renewals due (next 60 days)</h2>
            <span className="text-[11px] text-[#64748B]">{renewalsDue.length} renewal{renewalsDue.length !== 1 ? 's' : ''}</span>
          </div>
          {renewalsDue.length === 0 ? (
            <p className="text-[13px] text-[#64748B] text-center py-8">No renewals due in the next 60 days.</p>
          ) : (
            <div className="flex flex-col">
              <div className="flex text-[11px] font-semibold uppercase tracking-wider text-[#64748B] pb-2 border-b border-[#DDE1E7] px-2 gap-4">
                <span className="flex-1">Client</span>
                <span className="w-32">Policy</span>
                <span className="w-24">Premium</span>
                <span className="w-24">Due</span>
              </div>
              {renewalsDue.map(({ deal, client, days }) => (
                <div key={deal.id} className="flex items-center py-2.5 border-b border-[#DDE1E7] px-2 gap-4 hover:bg-[#F8FAFC] transition-colors last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[#0B1F3A] truncate">{client?.name ?? '—'}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{deal.policy_type}</p>
                  </div>
                  <span className="w-32 text-[11px] font-mono text-[#64748B] truncate">{deal.policy_number}</span>
                  <span className="w-24 text-[13px] font-mono text-[#11202E]">{formatCurrency(deal.premium_annual)}</span>
                  <div className="w-24">
                    <RenewalCountdown date={deal.renewal_date!} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* AI Activity feed */}
        <div className="bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Recent AI activity</h2>
          <ActivityFeed maxItems={6} />
        </div>

        {/* At-risk clients */}
        <div className="bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[14px] font-semibold text-[#0B1F3A]">AI-flagged at-risk clients</h2>
            <AlertTriangle size={15} className="text-[#D65A4A]" />
          </div>
          {atRiskClients.length === 0 ? (
            <p className="text-[13px] text-[#64748B] text-center py-8">No at-risk clients. All clear.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {atRiskClients.map((c) => (
                <div key={c.id} className="flex items-center gap-3 py-2.5 border-b border-[#DDE1E7] last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[#0B1F3A]">{c.name}</p>
                    <p className="text-[11px] text-[#64748B] capitalize">{c.type} · {c.source}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge type="kyc" value={c.kyc_status} />
                    <div className="text-right">
                      <p className="text-[11px] text-[#D65A4A] font-mono font-medium">Risk {c.risk_score}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Admin/Broker: Quick stats row */}
      {(isAdmin || isBroker) && (
        <div className="mt-6 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Pipeline quick stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Active claims', value: deals.filter(d => d.status === 'claim').length, icon: <FileText size={14} />, alert: true },
              { label: 'In underwriting', value: deals.filter(d => d.stage === 'Underwriting').length, icon: <Shield size={14} /> },
              { label: 'Total pipeline value', value: formatCurrency(deals.reduce((s, d) => s + d.value, 0)), icon: <DollarSign size={14} />, accent: true },
              { label: 'Clients total', value: MOCK_CLIENTS.length, icon: <Users size={14} /> },
            ].map((stat) => (
              <KpiCard key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} accent={stat.accent} alert={stat.alert} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
