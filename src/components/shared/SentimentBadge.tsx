interface Props { score: number | undefined }

export function SentimentBadge({ score }: Props) {
  if (score === undefined) return null
  const pct = Math.round(score * 100)
  let color = 'text-[#6B7280] bg-[#F3F4F6]'
  let label = 'Neutral'
  if (score >= 0.7) { color = 'text-[#1F8A5F] bg-[#E8F5EE]'; label = 'Positive' }
  else if (score <= 0.4) { color = 'text-[#D65A4A] bg-[#FDECEA]'; label = 'Negative' }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium ${color}`}>
      {label} · {pct}%
    </span>
  )
}
