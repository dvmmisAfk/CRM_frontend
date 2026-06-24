import { daysUntil } from '@/lib/formatters'

interface Props { date: string; showLabel?: boolean }

export function RenewalCountdown({ date, showLabel = true }: Props) {
  const days = daysUntil(date)
  const urgent = days <= 7
  const warning = days <= 30 && !urgent
  const color = urgent ? 'text-[#D65A4A]' : warning ? 'text-[#8B6914]' : 'text-[#1F8A5F]'
  const bg = urgent ? 'bg-[#FDECEA]' : warning ? 'bg-[#FFF8E6]' : 'bg-[#E8F5EE]'

  if (days < 0) return <span className="text-[11px] text-[#6B7280]">Overdue</span>

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium font-mono ${bg} ${color}`}>
      {days}d
      {showLabel && <span className="font-body font-normal">{days === 1 ? ' remaining' : ' remaining'}</span>}
    </span>
  )
}
