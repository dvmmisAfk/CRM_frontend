export const LIFECYCLE_STAGES = ['Lead', 'Quoted', 'Underwriting', 'Active', 'Renewal'] as const
export type LifecycleStage = typeof LIFECYCLE_STAGES[number]

export const LIFECYCLE_COLORS: Record<LifecycleStage, string> = {
  Lead: '#64748B',
  Quoted: '#C9A227',
  Underwriting: '#1F3A5F',
  Active: '#1F8A5F',
  Renewal: '#0B1F3A',
}

export const KYC_STATUSES = ['pending', 'verified', 'rejected', 'expired'] as const
export type KycStatus = typeof KYC_STATUSES[number]

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'converted', 'lost'] as const
export type LeadStatus = typeof LEAD_STATUSES[number]

export const COMMISSION_STATUSES = ['pending', 'approved', 'paid', 'disputed'] as const
export type CommissionStatus = typeof COMMISSION_STATUSES[number]

export const CLAIM_STATUSES = ['filed', 'under_review', 'approved', 'denied', 'settled'] as const
export type ClaimStatus = typeof CLAIM_STATUSES[number]

export const CHANNELS = ['call', 'email', 'whatsapp', 'sms', 'in_person'] as const
export type Channel = typeof CHANNELS[number]

export const ROLES = ['admin', 'broker', 'agent', 'support'] as const
export type Role = typeof ROLES[number]

export const SOURCE_TYPES = ['referral', 'website', 'cold_call', 'social', 'broker', 'event'] as const
