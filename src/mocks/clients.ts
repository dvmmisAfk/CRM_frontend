import type { KycStatus } from '@/lib/constants'

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  source: string
  type: 'individual' | 'business'
  kyc_status: KycStatus
  assigned_agent_id: string
  company?: string
  address?: string
  date_of_birth?: string
  risk_score?: number
  notes?: string
  created_at: string
  updated_at: string
}

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'Robert Ashby', email: 'r.ashby@email.com', phone: '+1 555 201 0001', source: 'referral', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u3', company: undefined, risk_score: 72, created_at: '2024-01-15T10:00:00Z', updated_at: '2026-05-20T14:30:00Z' },
  { id: 'c2', name: 'Meridian Group LLC', email: 'finance@meridiangroup.com', phone: '+1 555 201 0002', source: 'broker', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u4', company: 'Meridian Group LLC', risk_score: 88, created_at: '2024-01-22T10:00:00Z', updated_at: '2026-06-01T09:00:00Z' },
  { id: 'c3', name: 'Diana Holloway', email: 'd.holloway@personal.net', phone: '+1 555 201 0003', source: 'website', type: 'individual', kyc_status: 'pending', assigned_agent_id: 'u3', risk_score: 55, created_at: '2024-02-10T10:00:00Z', updated_at: '2026-06-10T11:00:00Z' },
  { id: 'c4', name: 'Coastal Dynamics Inc', email: 'ops@coastaldynamics.com', phone: '+1 555 201 0004', source: 'cold_call', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u6', company: 'Coastal Dynamics Inc', risk_score: 65, created_at: '2024-02-28T10:00:00Z', updated_at: '2026-06-15T16:00:00Z' },
  { id: 'c5', name: 'Samuel Osei', email: 's.osei@gmail.com', phone: '+1 555 201 0005', source: 'referral', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u3', risk_score: 91, created_at: '2024-03-05T10:00:00Z', updated_at: '2026-06-18T08:00:00Z' },
  { id: 'c6', name: 'Bright Future Schools', email: 'admin@brightfuture.edu', phone: '+1 555 201 0006', source: 'event', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u4', company: 'Bright Future Schools', risk_score: 78, created_at: '2024-03-15T10:00:00Z', updated_at: '2026-05-30T10:30:00Z' },
  { id: 'c7', name: 'Theresa Kaminski', email: 'theresa.k@outlook.com', phone: '+1 555 201 0007', source: 'social', type: 'individual', kyc_status: 'rejected', assigned_agent_id: 'u6', risk_score: 30, created_at: '2024-03-20T10:00:00Z', updated_at: '2026-06-05T13:00:00Z' },
  { id: 'c8', name: 'NorthStar Logistics', email: 'risk@northstarlogistics.com', phone: '+1 555 201 0008', source: 'broker', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u3', company: 'NorthStar Logistics', risk_score: 82, created_at: '2024-04-01T10:00:00Z', updated_at: '2026-06-20T09:30:00Z' },
  { id: 'c9', name: 'François Dubois', email: 'f.dubois@email.fr', phone: '+1 555 201 0009', source: 'referral', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u4', risk_score: 68, created_at: '2024-04-10T10:00:00Z', updated_at: '2026-06-12T14:00:00Z' },
  { id: 'c10', name: 'Green Valley Farm Co', email: 'cfo@greenvalleyfarm.com', phone: '+1 555 201 0010', source: 'cold_call', type: 'business', kyc_status: 'pending', assigned_agent_id: 'u6', company: 'Green Valley Farm Co', risk_score: 44, created_at: '2024-04-18T10:00:00Z', updated_at: '2026-06-22T17:00:00Z' },
  { id: 'c11', name: 'Alicia Morales', email: 'a.morales@icloud.com', phone: '+1 555 201 0011', source: 'website', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u3', risk_score: 76, created_at: '2024-05-02T10:00:00Z', updated_at: '2026-06-08T11:45:00Z' },
  { id: 'c12', name: 'TechBridge Solutions', email: 'insurance@techbridge.io', phone: '+1 555 201 0012', source: 'social', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u4', company: 'TechBridge Solutions', risk_score: 86, created_at: '2024-05-14T10:00:00Z', updated_at: '2026-06-17T09:00:00Z' },
  { id: 'c13', name: 'Henry Whitmore', email: 'henry.whitmore@legacy.com', phone: '+1 555 201 0013', source: 'referral', type: 'individual', kyc_status: 'expired', assigned_agent_id: 'u6', risk_score: 59, created_at: '2024-05-25T10:00:00Z', updated_at: '2026-04-15T10:00:00Z' },
  { id: 'c14', name: 'Pacific Rim Imports', email: 'finance@pacificrim.trade', phone: '+1 555 201 0014', source: 'broker', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u3', company: 'Pacific Rim Imports', risk_score: 73, created_at: '2024-06-01T10:00:00Z', updated_at: '2026-06-19T15:30:00Z' },
  { id: 'c15', name: 'Naomi Fitzgerald', email: 'naomi.f@protonmail.com', phone: '+1 555 201 0015', source: 'website', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u4', risk_score: 80, created_at: '2024-06-15T10:00:00Z', updated_at: '2026-06-21T08:00:00Z' },
  { id: 'c16', name: 'Summit Capital Partners', email: 'ops@summitcapital.fund', phone: '+1 555 201 0016', source: 'event', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u6', company: 'Summit Capital Partners', risk_score: 94, created_at: '2024-07-01T10:00:00Z', updated_at: '2026-06-23T12:00:00Z' },
  { id: 'c17', name: 'Kevin Oduya', email: 'k.oduya@work.com', phone: '+1 555 201 0017', source: 'cold_call', type: 'individual', kyc_status: 'pending', assigned_agent_id: 'u3', risk_score: 47, created_at: '2024-07-18T10:00:00Z', updated_at: '2026-06-24T07:30:00Z' },
  { id: 'c18', name: 'UrbanCore Realty Group', email: 'risk@urbancore.realty', phone: '+1 555 201 0018', source: 'referral', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u4', company: 'UrbanCore Realty Group', risk_score: 69, created_at: '2024-08-05T10:00:00Z', updated_at: '2026-06-16T14:00:00Z' },
  { id: 'c19', name: 'Carmen Reyes', email: 'carmen.reyes@yahoo.com', phone: '+1 555 201 0019', source: 'social', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u6', risk_score: 83, created_at: '2024-08-20T10:00:00Z', updated_at: '2026-06-13T10:00:00Z' },
  { id: 'c20', name: 'Harbour Medical Group', email: 'billing@harbourmed.health', phone: '+1 555 201 0020', source: 'broker', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u3', company: 'Harbour Medical Group', risk_score: 90, created_at: '2024-09-10T10:00:00Z', updated_at: '2026-06-20T16:00:00Z' },
  { id: 'c21', name: 'Patrick Dunleavy', email: 'p.dunleavy@gmail.com', phone: '+1 555 201 0021', source: 'website', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u4', risk_score: 62, created_at: '2024-09-28T10:00:00Z', updated_at: '2026-06-11T09:00:00Z' },
  { id: 'c22', name: 'BlueSky Aviation LLC', email: 'finance@blueskyaviation.co', phone: '+1 555 201 0022', source: 'event', type: 'business', kyc_status: 'pending', assigned_agent_id: 'u6', company: 'BlueSky Aviation LLC', risk_score: 51, created_at: '2024-10-15T10:00:00Z', updated_at: '2026-06-09T13:00:00Z' },
  { id: 'c23', name: 'Mei-Lin Zhang', email: 'meilin.zhang@corp.com', phone: '+1 555 201 0023', source: 'referral', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u3', risk_score: 87, created_at: '2024-11-02T10:00:00Z', updated_at: '2026-06-22T11:00:00Z' },
  { id: 'c24', name: 'Eastern Shore Fisheries', email: 'ops@eshorefisheries.com', phone: '+1 555 201 0024', source: 'cold_call', type: 'business', kyc_status: 'verified', assigned_agent_id: 'u4', company: 'Eastern Shore Fisheries', risk_score: 58, created_at: '2024-11-20T10:00:00Z', updated_at: '2026-06-14T15:00:00Z' },
  { id: 'c25', name: 'Arthur Pennington', email: 'art.pennington@email.com', phone: '+1 555 201 0025', source: 'social', type: 'individual', kyc_status: 'verified', assigned_agent_id: 'u6', risk_score: 74, created_at: '2024-12-01T10:00:00Z', updated_at: '2026-06-23T08:45:00Z' },
]
