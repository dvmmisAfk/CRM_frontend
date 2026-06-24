import type { LeadStatus } from '@/lib/constants'

export interface AiLeadScore {
  score: number
  label: 'hot' | 'warm' | 'cold'
  reasoning: string
  scored_at: string
}

export interface Lead {
  id: string
  client_id?: string
  prospect_name: string
  prospect_email: string
  prospect_phone?: string
  status: LeadStatus
  score?: number
  ai_score?: AiLeadScore
  source: string
  channel: string
  notes?: string
  assigned_to: string
  estimated_value?: number
  policy_interest?: string
  last_contacted?: string
  follow_up_date?: string
  created_at: string
  updated_at: string
}

export const MOCK_LEADS: Lead[] = [
  { id: 'l1', prospect_name: 'Olivia Hartman', prospect_email: 'olivia.h@gmail.com', prospect_phone: '+1 555 301 0001', status: 'new', source: 'website', channel: 'web_form', notes: 'Looking for family life insurance, has 2 dependents.', assigned_to: 'u3', estimated_value: 8500, policy_interest: 'Life Insurance', created_at: '2026-06-23T09:00:00Z', updated_at: '2026-06-23T09:00:00Z', ai_score: { score: 78, label: 'warm', reasoning: 'High intent signals from web form. Searching for life insurance with dependents indicates strong motivation. Mid-range income bracket suggests closing probability is good if reached within 48 hours.', scored_at: '2026-06-23T09:05:00Z' } },
  { id: 'l2', prospect_name: 'Derek Langston', prospect_email: 'd.langston@corp.net', prospect_phone: '+1 555 301 0002', status: 'contacted', source: 'cold_call', channel: 'phone', notes: 'Business owner, 12 employees. Interested in group health.', assigned_to: 'u4', estimated_value: 24000, policy_interest: 'Group Health', last_contacted: '2026-06-22T14:30:00Z', follow_up_date: '2026-06-26T10:00:00Z', created_at: '2026-06-20T10:00:00Z', updated_at: '2026-06-22T14:30:00Z', ai_score: { score: 85, label: 'hot', reasoning: 'Decision-maker contact confirmed. Business with 12 employees is ideal group health candidate. Has existing insurance expiring in 60 days, creating urgency. Budget authority confirmed.', scored_at: '2026-06-22T15:00:00Z' } },
  { id: 'l3', prospect_name: 'Sunita Patel', prospect_email: 'sunita.patel@medical.org', prospect_phone: '+1 555 301 0003', status: 'qualified', source: 'referral', channel: 'email', notes: 'Referred by Harbour Medical. Physician, looking for malpractice coverage.', assigned_to: 'u6', estimated_value: 31000, policy_interest: 'Medical Malpractice', last_contacted: '2026-06-21T11:00:00Z', follow_up_date: '2026-06-25T09:00:00Z', created_at: '2026-06-18T10:00:00Z', updated_at: '2026-06-21T11:00:00Z', ai_score: { score: 92, label: 'hot', reasoning: 'Referral from existing high-value client dramatically increases trust score. Physician specialty (dermatology) is a standard risk profile. Policy value in target range. Strong close probability.', scored_at: '2026-06-21T11:30:00Z' } },
  { id: 'l4', prospect_name: 'Marcus Bellamy', prospect_email: 'm.bellamy@yahoo.com', status: 'new', source: 'social', channel: 'linkedin', notes: 'Senior engineer at tech company. No prior insurance inquiry.', assigned_to: 'u3', estimated_value: 5200, policy_interest: 'Term Life', created_at: '2026-06-24T07:00:00Z', updated_at: '2026-06-24T07:00:00Z' },
  { id: 'l5', prospect_name: 'Portsmith Manufacturing', prospect_email: 'cfo@portsmith.mfg', prospect_phone: '+1 555 301 0005', status: 'qualified', source: 'event', channel: 'trade_show', notes: 'Met at industry expo. Manufacturing plant, need product liability + workers comp.', assigned_to: 'u4', estimated_value: 67000, policy_interest: 'Commercial Package', last_contacted: '2026-06-20T16:00:00Z', follow_up_date: '2026-06-27T14:00:00Z', created_at: '2026-06-15T10:00:00Z', updated_at: '2026-06-20T16:00:00Z', ai_score: { score: 88, label: 'hot', reasoning: 'CFO level contact. Manufacturing with 45 employees requires mandatory workers comp. Trade show context indicates active comparison shopping. Multi-policy opportunity (product liability + workers comp) increases LTV.', scored_at: '2026-06-20T17:00:00Z' } },
  { id: 'l6', prospect_name: 'Rachel Nkomo', prospect_email: 'rachel.nkomo@startup.io', status: 'contacted', source: 'website', channel: 'chat', notes: 'Early-stage startup founder. Exploring D&O and cyber.', assigned_to: 'u6', estimated_value: 18000, policy_interest: 'D&O + Cyber', last_contacted: '2026-06-23T15:00:00Z', follow_up_date: '2026-06-26T14:00:00Z', created_at: '2026-06-22T10:00:00Z', updated_at: '2026-06-23T15:00:00Z', ai_score: { score: 62, label: 'warm', reasoning: 'Startup-stage company — budget constraints may delay closing. However, D&O and cyber are compliance-driven purchases for VC-backed companies. Worth qualifying for funding stage before investing more time.', scored_at: '2026-06-23T16:00:00Z' } },
  { id: 'l7', prospect_name: 'William Hargreaves', prospect_email: 'w.hargreaves@privatemail.com', prospect_phone: '+1 555 301 0007', status: 'lost', source: 'referral', channel: 'phone', notes: 'Chose competitor. Premium sensitivity was the deciding factor.', assigned_to: 'u3', estimated_value: 12000, policy_interest: 'Home + Auto Bundle', last_contacted: '2026-06-18T10:00:00Z', created_at: '2026-06-10T10:00:00Z', updated_at: '2026-06-18T10:00:00Z', ai_score: { score: 35, label: 'cold', reasoning: 'Lost to price-competitive broker. Client indicated they found comparable coverage at 18% lower premium. No loyalty signals detected. Re-engagement possible at next renewal cycle (12 months).', scored_at: '2026-06-18T11:00:00Z' } },
  { id: 'l8', prospect_name: 'Centro Health Systems', prospect_email: 'procurement@centrohealth.org', prospect_phone: '+1 555 301 0008', status: 'converted', source: 'broker', channel: 'email', notes: 'Large healthcare network. Converted to client — see Harbour Medical referral.', assigned_to: 'u3', estimated_value: 85000, policy_interest: 'Group Health + Malpractice', last_contacted: '2026-06-15T09:00:00Z', created_at: '2026-05-20T10:00:00Z', updated_at: '2026-06-15T09:00:00Z', ai_score: { score: 97, label: 'hot', reasoning: 'Successfully converted. Enterprise healthcare network with 200+ staff. Multi-policy relationship established. High retention probability.', scored_at: '2026-06-14T10:00:00Z' } },
  { id: 'l9', prospect_name: 'Aisha Conteh', prospect_email: 'aisha.c@email.com', status: 'new', source: 'social', channel: 'instagram', notes: 'Inquired about renters insurance via DM.', assigned_to: 'u6', estimated_value: 1800, policy_interest: 'Renters Insurance', created_at: '2026-06-24T06:30:00Z', updated_at: '2026-06-24T06:30:00Z' },
  { id: 'l10', prospect_name: 'GreenPath Energy Ltd', prospect_email: 'risk@greenpathrenewable.com', prospect_phone: '+1 555 301 0010', status: 'contacted', source: 'cold_call', channel: 'phone', notes: 'Renewable energy company, offshore wind assets. Complex risk profile.', assigned_to: 'u4', estimated_value: 145000, policy_interest: 'Energy & Infrastructure', last_contacted: '2026-06-23T11:00:00Z', follow_up_date: '2026-06-28T10:00:00Z', created_at: '2026-06-20T10:00:00Z', updated_at: '2026-06-23T11:00:00Z', ai_score: { score: 74, label: 'warm', reasoning: 'High-value prospect but complex underwriting requirements. Offshore wind assets require specialist insurers. Recommend looping in broker-level expertise before next contact. Strong revenue potential if closed.', scored_at: '2026-06-23T12:00:00Z' } },
  { id: 'l11', prospect_name: 'Felix Drummond', prospect_email: 'f.drummond@freelance.com', status: 'new', source: 'website', channel: 'web_form', notes: 'Freelance consultant. Interested in professional indemnity.', assigned_to: 'u3', estimated_value: 4500, policy_interest: 'Professional Indemnity', created_at: '2026-06-24T08:00:00Z', updated_at: '2026-06-24T08:00:00Z' },
  { id: 'l12', prospect_name: 'Vantage Hospitality Group', prospect_email: 'finance@vantagehospitality.com', prospect_phone: '+1 555 301 0012', status: 'qualified', source: 'event', channel: 'conference', notes: '3 hotels, 180 staff. Current insurer is AXA, renewal in 90 days.', assigned_to: 'u6', estimated_value: 78000, policy_interest: 'Commercial Package', last_contacted: '2026-06-22T13:00:00Z', follow_up_date: '2026-06-27T09:00:00Z', created_at: '2026-06-17T10:00:00Z', updated_at: '2026-06-22T13:00:00Z', ai_score: { score: 89, label: 'hot', reasoning: 'Active competitor contract with 90-day renewal window creates a clear urgency trigger. Multi-property hospitality is a high-value risk class. Finance director contacted directly — decision authority confirmed.', scored_at: '2026-06-22T14:00:00Z' } },
]
