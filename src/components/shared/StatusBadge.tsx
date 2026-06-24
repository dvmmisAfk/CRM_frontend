interface Props {
  type: 'kyc' | 'claim' | 'policy' | 'commission' | 'lead' | 'generic'
  value: string
  size?: 'sm' | 'md'
}

const configs: Record<string, { bg: string; text: string; label: string }> = {
  // KYC
  verified:      { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Verified' },
  pending:       { bg: 'bg-[#FFF8E6]', text: 'text-[#8B6914]', label: 'Pending' },
  rejected:      { bg: 'bg-[#FDECEA]', text: 'text-[#D65A4A]', label: 'Rejected' },
  expired:       { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: 'Expired' },
  // Lifecycle
  Lead:          { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: 'Lead' },
  Quoted:        { bg: 'bg-[#FFF8E6]', text: 'text-[#8B6914]', label: 'Quoted' },
  Underwriting:  { bg: 'bg-[#EBF0F8]', text: 'text-[#1F3A5F]', label: 'Underwriting' },
  Active:        { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Active' },
  Renewal:       { bg: 'bg-[#F0ECF8]', text: 'text-[#5B4B8A]', label: 'Renewal' },
  // Claims
  filed:         { bg: 'bg-[#FFF8E6]', text: 'text-[#8B6914]', label: 'Filed' },
  under_review:  { bg: 'bg-[#EBF0F8]', text: 'text-[#1F3A5F]', label: 'Under Review' },
  approved:      { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Approved' },
  denied:        { bg: 'bg-[#FDECEA]', text: 'text-[#D65A4A]', label: 'Denied' },
  settled:       { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Settled' },
  // Commissions
  paid:          { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Paid' },
  disputed:      { bg: 'bg-[#FDECEA]', text: 'text-[#D65A4A]', label: 'Disputed' },
  // Lead statuses
  new:           { bg: 'bg-[#EBF0F8]', text: 'text-[#1F3A5F]', label: 'New' },
  contacted:     { bg: 'bg-[#FFF8E6]', text: 'text-[#8B6914]', label: 'Contacted' },
  qualified:     { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Qualified' },
  converted:     { bg: 'bg-[#E8F5EE]', text: 'text-[#0B1F3A]', label: 'Converted' },
  lost:          { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: 'Lost' },
  // Policy status
  active:        { bg: 'bg-[#E8F5EE]', text: 'text-[#1F8A5F]', label: 'Active' },
  claim:         { bg: 'bg-[#FDECEA]', text: 'text-[#D65A4A]', label: 'Claim' },
  lapsed:        { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: 'Lapsed' },
  cancelled:     { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: 'Cancelled' },
}

export function StatusBadge({ value, size = 'sm' }: Props) {
  const config = configs[value] ?? { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', label: value }
  const pad = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
  return (
    <span className={`inline-flex items-center rounded font-body font-medium tracking-wide ${pad} ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  )
}
