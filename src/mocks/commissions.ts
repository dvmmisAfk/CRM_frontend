import type { CommissionStatus } from '@/lib/constants'

export interface Commission {
  id: string
  deal_id: string
  agent_id: string
  amount: number
  rate: number
  status: CommissionStatus
  paid_at?: string
  approved_at?: string
  approved_by?: string
  period: string
  notes?: string
  created_at: string
}

export const MOCK_COMMISSIONS: Commission[] = [
  { id: 'com1', deal_id: 'd1', agent_id: 'u3', amount: 4200, rate: 0.035, status: 'paid', paid_at: '2025-03-15T10:00:00Z', approved_at: '2025-03-10T10:00:00Z', approved_by: 'u2', period: '2025-Q1', created_at: '2025-03-01T10:00:00Z' },
  { id: 'com2', deal_id: 'd2', agent_id: 'u4', amount: 14250, rate: 0.05, status: 'paid', paid_at: '2024-12-01T10:00:00Z', approved_at: '2024-11-28T10:00:00Z', approved_by: 'u7', period: '2024-Q4', created_at: '2024-11-15T10:00:00Z' },
  { id: 'com3', deal_id: 'd5', agent_id: 'u3', amount: 5600, rate: 0.04, status: 'paid', paid_at: '2025-09-01T10:00:00Z', approved_at: '2025-08-28T10:00:00Z', approved_by: 'u2', period: '2025-Q3', created_at: '2025-08-10T10:00:00Z' },
  { id: 'com4', deal_id: 'd8', agent_id: 'u3', amount: 17500, rate: 0.05, status: 'paid', paid_at: '2025-05-01T10:00:00Z', approved_at: '2025-04-28T10:00:00Z', approved_by: 'u2', period: '2025-Q2', created_at: '2025-04-01T10:00:00Z' },
  { id: 'com5', deal_id: 'd9', agent_id: 'u4', amount: 6400, rate: 0.04, status: 'paid', paid_at: '2025-10-01T10:00:00Z', approved_at: '2025-09-28T10:00:00Z', approved_by: 'u7', period: '2025-Q4', created_at: '2025-09-20T10:00:00Z' },
  { id: 'com6', deal_id: 'd11', agent_id: 'u3', amount: 3200, rate: 0.04, status: 'paid', paid_at: '2026-01-05T10:00:00Z', approved_at: '2026-01-03T10:00:00Z', approved_by: 'u2', period: '2025-Q4', created_at: '2025-12-01T10:00:00Z' },
  { id: 'com7', deal_id: 'd14', agent_id: 'u3', amount: 10500, rate: 0.05, status: 'paid', paid_at: '2025-11-05T10:00:00Z', approved_at: '2025-11-02T10:00:00Z', approved_by: 'u2', period: '2025-Q4', created_at: '2025-10-15T10:00:00Z' },
  { id: 'com8', deal_id: 'd15', agent_id: 'u4', amount: 7200, rate: 0.04, status: 'paid', paid_at: '2026-01-10T10:00:00Z', approved_at: '2026-01-07T10:00:00Z', approved_by: 'u7', period: '2025-Q4', created_at: '2025-11-30T10:00:00Z' },
  { id: 'com9', deal_id: 'd16', agent_id: 'u6', amount: 34000, rate: 0.05, status: 'paid', paid_at: '2025-02-10T10:00:00Z', approved_at: '2025-02-07T10:00:00Z', approved_by: 'u2', period: '2025-Q1', created_at: '2025-01-15T10:00:00Z' },
  { id: 'com10', deal_id: 'd18', agent_id: 'u4', amount: 14750, rate: 0.05, status: 'paid', paid_at: '2025-06-10T10:00:00Z', approved_at: '2025-06-07T10:00:00Z', approved_by: 'u7', period: '2025-Q2', created_at: '2025-05-20T10:00:00Z' },
  { id: 'com11', deal_id: 'd19', agent_id: 'u6', amount: 5900, rate: 0.04, status: 'paid', paid_at: '2025-07-10T10:00:00Z', approved_at: '2025-07-07T10:00:00Z', approved_by: 'u2', period: '2025-Q3', created_at: '2025-07-01T10:00:00Z' },
  { id: 'com12', deal_id: 'd23', agent_id: 'u3', amount: 11200, rate: 0.04, status: 'paid', paid_at: '2026-01-05T10:00:00Z', approved_at: '2026-01-03T10:00:00Z', approved_by: 'u2', period: '2025-Q4', created_at: '2025-12-20T10:00:00Z' },
  { id: 'com13', deal_id: 'd25', agent_id: 'u6', amount: 3600, rate: 0.04, status: 'paid', paid_at: '2025-10-15T10:00:00Z', approved_at: '2025-10-12T10:00:00Z', approved_by: 'u2', period: '2025-Q4', created_at: '2025-10-05T10:00:00Z' },
  { id: 'com14', deal_id: 'd34', agent_id: 'u3', amount: 7250, rate: 0.05, status: 'paid', paid_at: '2025-07-01T10:00:00Z', approved_at: '2025-06-28T10:00:00Z', approved_by: 'u2', period: '2025-Q3', created_at: '2025-06-10T10:00:00Z' },
  { id: 'com15', deal_id: 'd36', agent_id: 'u4', amount: 4900, rate: 0.05, status: 'paid', paid_at: '2025-12-01T10:00:00Z', approved_at: '2025-11-28T10:00:00Z', approved_by: 'u7', period: '2025-Q4', created_at: '2025-11-01T10:00:00Z' },
  // 2026 commissions (recent)
  { id: 'com16', deal_id: 'd6', agent_id: 'u4', amount: 9100, rate: 0.05, status: 'approved', approved_at: '2026-06-20T10:00:00Z', approved_by: 'u7', period: '2026-Q2', created_at: '2026-06-05T10:00:00Z' },
  { id: 'com17', deal_id: 'd13', agent_id: 'u6', amount: 4800, rate: 0.035, status: 'pending', period: '2026-Q2', created_at: '2026-06-01T10:00:00Z' },
  { id: 'com18', deal_id: 'd20', agent_id: 'u3', amount: 26000, rate: 0.05, status: 'pending', period: '2026-Q3', created_at: '2026-06-20T10:00:00Z', notes: 'Pending renewal confirmation from client' },
  { id: 'com19', deal_id: 'd26', agent_id: 'u3', amount: 3100, rate: 0.04, status: 'approved', approved_at: '2026-06-18T10:00:00Z', approved_by: 'u2', period: '2026-Q2', created_at: '2026-06-15T10:00:00Z' },
  { id: 'com20', deal_id: 'd30', agent_id: 'u6', amount: 29000, rate: 0.05, status: 'pending', period: '2026-Q3', created_at: '2026-06-23T10:00:00Z', notes: 'Large renewal, awaiting broker sign-off' },
  { id: 'com21', deal_id: 'd33', agent_id: 'u3', amount: 2400, rate: 0.036, status: 'approved', approved_at: '2026-06-22T10:00:00Z', approved_by: 'u2', period: '2026-Q2', created_at: '2026-06-18T10:00:00Z' },
  { id: 'com22', deal_id: 'd39', agent_id: 'u4', amount: 18750, rate: 0.05, status: 'pending', period: '2026-Q3', created_at: '2026-06-19T10:00:00Z' },
  { id: 'com23', deal_id: 'd40', agent_id: 'u4', amount: 3400, rate: 0.036, status: 'disputed', period: '2026-Q1', created_at: '2026-02-14T10:00:00Z', notes: 'Dispute: agent split not agreed in advance. Escalated to broker for resolution.' },
  { id: 'com24', deal_id: 'd1', agent_id: 'u3', amount: 4200, rate: 0.035, status: 'approved', approved_at: '2026-06-10T10:00:00Z', approved_by: 'u2', period: '2026-Q2', created_at: '2026-06-01T10:00:00Z', notes: 'Annual renewal commission' },
]
