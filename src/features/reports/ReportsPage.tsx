import { useQuery } from '@tanstack/react-query'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts'
import { aiService } from '@/services/aiService'
import { MOCK_USERS, MOCK_DEALS, MOCK_COMMISSIONS } from '@/mocks'
import { formatCurrency } from '@/lib/formatters'
import { LIFECYCLE_STAGES, LIFECYCLE_COLORS } from '@/lib/constants'

const CONVERSION_DATA = [
  { stage: 'Lead', count: 42, color: '#64748B' },
  { stage: 'Quoted', count: 29, color: '#C9A227' },
  { stage: 'Underwriting', count: 18, color: '#1F3A5F' },
  { stage: 'Active', count: 28, color: '#1F8A5F' },
  { stage: 'Renewal', count: 12, color: '#0B1F3A' },
]

const MONTHLY_PREMIUM = [
  { month: 'Jan', premium: 142000 },
  { month: 'Feb', premium: 198000 },
  { month: 'Mar', premium: 167000 },
  { month: 'Apr', premium: 231000 },
  { month: 'May', premium: 289000 },
  { month: 'Jun', premium: 341000 },
]

const AI_COST_DATA = [
  { month: 'Jan', interactions: 28, cost: 420 },
  { month: 'Feb', interactions: 45, cost: 675 },
  { month: 'Mar', interactions: 38, cost: 570 },
  { month: 'Apr', interactions: 67, cost: 1005 },
  { month: 'May', interactions: 102, cost: 1530 },
  { month: 'Jun', interactions: 142, cost: 2130 },
]

export function ReportsPage() {
  const { data: report } = useQuery({
    queryKey: ['dashboard-report'],
    queryFn: aiService.getDashboardReport,
  })

  // Agent productivity leaderboard
  const agents = MOCK_USERS.filter(u => u.role === 'agent' || u.role === 'broker')
  const agentStats = agents.map(agent => {
    const agentDeals = MOCK_DEALS.filter(d => d.agent_id === agent.id)
    const agentCommissions = MOCK_COMMISSIONS.filter(c => c.agent_id === agent.id)
    return {
      name: agent.name.split(' ')[0],
      policies: agentDeals.length,
      value: agentDeals.reduce((s, d) => s + d.value, 0),
      commission: agentCommissions.reduce((s, c) => s + c.amount, 0),
    }
  }).sort((a, b) => b.policies - a.policies)

  const policyTypeBreakdown = MOCK_DEALS.reduce<Record<string, number>>((acc, d) => {
    acc[d.policy_type] = (acc[d.policy_type] ?? 0) + 1
    return acc
  }, {})
  const pieData = Object.entries(policyTypeBreakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value], i) => ({ name, value, color: ['#0B1F3A', '#1F3A5F', '#C9A227', '#1F8A5F', '#64748B', '#CBD2D9'][i] }))

  return (
    <div className="p-6 max-w-[1400px]">
      <div className="mb-6">
        <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Reports</h1>
        <p className="text-[13px] text-[#64748B] mt-0.5">Business intelligence and pipeline analytics</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Conversion rate', value: `${Math.round((report?.conversion_rate ?? 0.34) * 100)}%`, sub: 'Lead → Active' },
          { label: 'Avg. policy value', value: formatCurrency(report?.avg_policy_value ?? 387500), sub: 'All active policies' },
          { label: 'AI interactions MTD', value: report?.ai_interactions_mtd ?? 142, sub: 'Current month' },
          { label: 'Compliance pass rate', value: '94%', sub: 'KYC verified clients' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-[6px] p-4 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#64748B] mb-1">{s.label}</p>
            <p className="font-display text-[22px] font-semibold text-[#0B1F3A] leading-none">{s.value}</p>
            <p className="text-[11px] text-[#64748B] mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Conversion funnel */}
        <div className="bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Pipeline conversion funnel</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={CONVERSION_DATA} layout="vertical" barSize={20}>
              <CartesianGrid horizontal={false} stroke="#DDE1E7" />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="stage" type="category" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip
                contentStyle={{ border: '1px solid #DDE1E7', borderRadius: '6px', fontSize: '12px' }}
                formatter={(v) => [String(v ?? ''), 'Policies']}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {CONVERSION_DATA.map((entry) => (
                  <Cell key={entry.stage} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly premium */}
        <div className="bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Premium volume (2026 YTD)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MONTHLY_PREMIUM}>
              <CartesianGrid vertical={false} stroke="#DDE1E7" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ border: '1px solid #DDE1E7', borderRadius: '6px', fontSize: '12px' }}
                formatter={(v) => [typeof v === 'number' ? formatCurrency(v) : String(v ?? ''), 'Premium']}
              />
              <Line type="monotone" dataKey="premium" stroke="#C9A227" strokeWidth={2} dot={{ fill: '#C9A227', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent leaderboard */}
        <div className="lg:col-span-2 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Agent productivity leaderboard</h2>
          <div>
            <div className="flex text-[11px] font-semibold uppercase tracking-wider text-[#64748B] pb-2 border-b border-[#DDE1E7] px-2 gap-4">
              <span className="w-6">#</span>
              <span className="flex-1">Agent</span>
              <span className="w-20">Policies</span>
              <span className="w-32">Total value</span>
              <span className="w-28">Commission</span>
            </div>
            {agentStats.map((agent, i) => (
              <div key={agent.name} className="flex items-center py-3 border-b border-[#DDE1E7] last:border-0 px-2 gap-4 hover:bg-[#F8FAFC] transition-colors">
                <span className={`w-6 text-[12px] font-display font-bold ${i === 0 ? 'text-[#C9A227]' : 'text-[#CBD2D9]'}`}>{i + 1}</span>
                <span className="flex-1 text-[13px] font-medium text-[#0B1F3A]">{agent.name}</span>
                <span className="w-20 text-[13px] font-mono text-[#64748B]">{agent.policies}</span>
                <span className="w-32 text-[13px] font-mono text-[#64748B]">{formatCurrency(agent.value)}</span>
                <span className="w-28 text-[13px] font-mono text-[#C9A227] font-medium">{formatCurrency(agent.commission)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Policy type breakdown */}
        <div className="bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
          <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Policy types</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} strokeWidth={2}>
                {pieData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ border: '1px solid #DDE1E7', borderRadius: '6px', fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1.5 mt-2">
            {pieData.map((e) => (
              <div key={e.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: e.color }} />
                <span className="text-[11px] text-[#64748B] flex-1 truncate">{e.name}</span>
                <span className="text-[11px] font-mono text-[#0B1F3A] font-medium">{e.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI cost */}
      <div className="mt-6 bg-white rounded-[6px] p-5 shadow-[0_1px_3px_rgba(11,31,58,0.06)]">
        <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">AI usage & cost</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={AI_COST_DATA} barGap={4}>
            <CartesianGrid vertical={false} stroke="#DDE1E7" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip contentStyle={{ border: '1px solid #DDE1E7', borderRadius: '6px', fontSize: '12px' }} />
            <Bar yAxisId="left" dataKey="interactions" fill="#1F3A5F" radius={[4, 4, 0, 0]} barSize={20} name="Interactions" />
            <Bar yAxisId="right" dataKey="cost" fill="#C9A227" radius={[4, 4, 0, 0]} barSize={20} name="Cost ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
