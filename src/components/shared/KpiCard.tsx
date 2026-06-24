import type { ReactNode } from 'react'

interface Props {
  label: string
  value: string | number
  subtext?: string
  icon?: ReactNode
  accent?: boolean
  alert?: boolean
  trend?: { value: string; up: boolean }
}

export function KpiCard({ label, value, subtext, icon, accent, alert, trend }: Props) {
  const border = accent ? 'border-l-[3px] border-l-[#C9A227]' : alert ? 'border-l-[3px] border-l-[#D65A4A]' : 'border-l-[3px] border-l-transparent'
  return (
    <div className={`bg-white rounded-[6px] p-4 shadow-[0_1px_3px_rgba(11,31,58,0.06)] ${border}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-widest text-[#64748B] mb-1">{label}</p>
          <p className={`font-display font-semibold leading-none ${accent ? 'text-[#C9A227]' : alert ? 'text-[#D65A4A]' : 'text-[#0B1F3A]'} text-2xl`}>
            {value}
          </p>
          {subtext && <p className="text-[12px] text-[#64748B] mt-1">{subtext}</p>}
          {trend && (
            <p className={`text-[11px] mt-1 font-medium ${trend.up ? 'text-[#1F8A5F]' : 'text-[#D65A4A]'}`}>
              {trend.up ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center bg-[#F3F5F7] text-[#1F3A5F]">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
