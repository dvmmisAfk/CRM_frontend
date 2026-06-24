import { useState } from 'react'
import { Shield, Users, Settings, FileText, Plus, Edit } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ActivityFeed, AuditLogRow, type ActivityItem } from '@/components/shared/ActivityFeed'
import { MOCK_USERS } from '@/mocks'
import { formatDate } from '@/lib/formatters'

const AUDIT_LOG: ActivityItem[] = [
  { id: 'audit1', type: 'policy_update', title: 'Stage update', description: 'Deal d12 moved to Underwriting by u4', timestamp: '2026-06-24T09:00:00Z', actor: 'Daniel Torres' },
  { id: 'audit2', type: 'ai_score', title: 'AI scoring run', description: 'Lead l3 (Sunita Patel) scored 92/100', timestamp: '2026-06-24T08:45:00Z', actor: 'AI' },
  { id: 'audit3', type: 'new_lead', title: 'New lead created', description: 'Lead l11 (Felix Drummond) assigned to Priya Nair', timestamp: '2026-06-24T08:05:00Z', actor: 'Priya Nair' },
  { id: 'audit4', type: 'communication', title: 'Communication logged', description: 'Call with NorthStar Logistics (c8) — 20 min', timestamp: '2026-06-23T15:30:00Z', actor: 'Priya Nair' },
  { id: 'audit5', type: 'policy_update', title: 'Commission approved', description: 'Commission com17 ($4,800) approved by broker', timestamp: '2026-06-23T11:00:00Z', actor: 'Marcus Webb' },
  { id: 'audit6', type: 'ai_summary', title: 'AI email draft', description: 'Draft generated for Harbour Medical renewal', timestamp: '2026-06-23T09:30:00Z', actor: 'AI' },
  { id: 'audit7', type: 'new_lead', title: 'Lead converted', description: 'Centro Health Systems (l8) converted to client', timestamp: '2026-06-22T16:00:00Z', actor: 'Priya Nair' },
  { id: 'audit8', type: 'policy_update', title: 'Document uploaded', description: 'Settlement agreement uploaded for UrbanCore (c18)', timestamp: '2026-06-22T10:15:00Z', actor: 'Daniel Torres' },
]

const COMMISSION_RULES = [
  { id: 'cr1', policy_type: 'Life Insurance', rate: '3.5%', threshold: '$50,000', notes: 'All life products' },
  { id: 'cr2', policy_type: 'Commercial Property', rate: '5.0%', threshold: '$200,000', notes: 'Commercial lines' },
  { id: 'cr3', policy_type: 'Health Insurance', rate: '4.0%', threshold: 'Any', notes: 'Individual + group' },
  { id: 'cr4', policy_type: 'Specialty / Aviation / Marine', rate: '5.0%', threshold: '$500,000', notes: 'Specialist classes' },
  { id: 'cr5', policy_type: 'Auto Insurance', rate: '3.6%', threshold: 'Any', notes: 'Personal lines' },
]

const TABS = ['Users & Roles', 'Audit Log', 'Commission Rules', 'Tenant Settings']

export function AdminPage() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[#0B1F3A] rounded-[6px] flex items-center justify-center">
          <Settings size={18} className="text-[#C9A227]" />
        </div>
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Admin Settings</h1>
          <p className="text-[13px] text-[#64748B]">Manage users, roles, commissions, and audit logs</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-[#DDE1E7] mb-6">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors -mb-px ${
              activeTab === i ? 'border-[#C9A227] text-[#0B1F3A]' : 'border-transparent text-[#64748B] hover:text-[#0B1F3A]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        {activeTab === 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[14px] font-semibold text-[#0B1F3A]">Users & Roles</h2>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[12px] font-medium rounded-[6px] transition-colors">
                <Plus size={12} />
                Invite user
              </button>
            </div>
            <div>
              <div className="flex text-[11px] font-semibold uppercase tracking-wider text-[#64748B] pb-2 border-b border-[#DDE1E7] px-2 gap-4">
                <span className="flex-1">User</span>
                <span className="w-24">Role</span>
                <span className="w-24">Status</span>
                <span className="w-36">Last login</span>
                <span className="w-16">Actions</span>
              </div>
              {MOCK_USERS.map(user => (
                <div key={user.id} className="flex items-center py-3 border-b border-[#DDE1E7] last:border-0 px-2 gap-4 hover:bg-[#F8FAFC] transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[#0B1F3A]">{user.name}</p>
                    <p className="text-[11px] text-[#64748B]">{user.email}</p>
                  </div>
                  <div className="w-24">
                    <StatusBadge type="generic" value={user.role === 'admin' ? 'verified' : user.role === 'broker' ? 'qualified' : 'active'} />
                  </div>
                  <div className="w-24">
                    <StatusBadge type="generic" value={user.is_active ? 'active' : 'lapsed'} />
                  </div>
                  <span className="w-36 text-[12px] font-mono text-[#64748B]">
                    {user.last_login ? formatDate(user.last_login) : 'Never'}
                  </span>
                  <button className="w-16 flex items-center gap-1 text-[11px] text-[#64748B] hover:text-[#0B1F3A] transition-colors">
                    <Edit size={12} />
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div>
            <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Audit Log</h2>
            <div>
              {AUDIT_LOG.map(item => <AuditLogRow key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[14px] font-semibold text-[#0B1F3A]">Commission Rules</h2>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[12px] font-medium rounded-[6px] transition-colors">
                <Plus size={12} />
                Add rule
              </button>
            </div>
            <div>
              <div className="flex text-[11px] font-semibold uppercase tracking-wider text-[#64748B] pb-2 border-b border-[#DDE1E7] px-2 gap-4">
                <span className="flex-1">Policy type</span>
                <span className="w-20">Rate</span>
                <span className="w-32">Min threshold</span>
                <span className="flex-1">Notes</span>
                <span className="w-16">Actions</span>
              </div>
              {COMMISSION_RULES.map(rule => (
                <div key={rule.id} className="flex items-center py-3 border-b border-[#DDE1E7] last:border-0 px-2 gap-4 hover:bg-[#F8FAFC] transition-colors">
                  <span className="flex-1 text-[13px] font-medium text-[#0B1F3A]">{rule.policy_type}</span>
                  <span className="w-20 text-[14px] font-mono font-semibold text-[#C9A227]">{rule.rate}</span>
                  <span className="w-32 text-[13px] font-mono text-[#64748B]">{rule.threshold}</span>
                  <span className="flex-1 text-[12px] text-[#64748B] italic">{rule.notes}</span>
                  <button className="w-16 flex items-center gap-1 text-[11px] text-[#64748B] hover:text-[#0B1F3A] transition-colors">
                    <Edit size={12} />
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="max-w-lg">
            <h2 className="text-[14px] font-semibold text-[#0B1F3A] mb-4">Tenant settings</h2>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Company name', value: 'BrokerCRM Demo Brokerage', type: 'text' },
                { label: 'Default currency', value: 'USD', type: 'text' },
                { label: 'Fiscal year start', value: 'January', type: 'text' },
                { label: 'AI scoring threshold', value: '60', type: 'text' },
                { label: 'KYC renewal period (months)', value: '24', type: 'text' },
              ].map(({ label, value, type }) => (
                <div key={label}>
                  <label className="block text-[12px] font-medium text-[#11202E] mb-1">{label}</label>
                  <input
                    type={type}
                    defaultValue={value}
                    className="w-full px-3 py-2.5 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] transition-colors"
                  />
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <button className="px-4 py-2 text-[13px] font-medium bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white rounded-[6px] transition-colors">
                  Save settings
                </button>
                <button className="px-4 py-2 text-[13px] text-[#64748B] border border-[#DDE1E7] rounded-[6px] hover:bg-[#F3F5F7] transition-colors">
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
