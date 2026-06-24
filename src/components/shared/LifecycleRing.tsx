import { useEffect, useRef, useState } from 'react'
import { LIFECYCLE_STAGES, LIFECYCLE_COLORS } from '@/lib/constants'
import type { LifecycleStage } from '@/lib/constants'

interface StageCount {
  stage: LifecycleStage
  count: number
}

interface Props {
  /** For policy detail: show a single active stage */
  activeStage?: LifecycleStage
  /** For dashboard: show stage distribution */
  stageCounts?: StageCount[]
  size?: number
  showLegend?: boolean
}

export function LifecycleRing({ activeStage, stageCounts, size = 160, showLegend = true }: Props) {
  const [animated, setAnimated] = useState(false)
  const animRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    animRef.current = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(animRef.current)
  }, [])

  const cx = size / 2
  const cy = size / 2
  const r = (size / 2) - 16
  const circumference = 2 * Math.PI * r
  const strokeWidth = 14

  if (activeStage) {
    // Single-policy detail: show stage progress along the ring
    const stageIndex = LIFECYCLE_STAGES.indexOf(activeStage)
    const progress = (stageIndex + 1) / LIFECYCLE_STAGES.length
    const dashArray = circumference
    const dashOffset = circumference * (1 - (animated ? progress : 0))
    const color = LIFECYCLE_COLORS[activeStage]

    return (
      <div className="flex items-start gap-6">
        <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            {/* Track */}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#DDE1E7" strokeWidth={strokeWidth} />
            {/* Progress */}
            <circle
              cx={cx} cy={cy} r={r} fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-[11px] font-semibold text-[#64748B] uppercase tracking-wider leading-none">Stage</span>
            <span className="font-display text-[15px] font-bold text-[#0B1F3A] mt-0.5 leading-tight text-center px-2">{activeStage}</span>
          </div>
        </div>

        {showLegend && (
          <div className="flex flex-col gap-1.5 pt-1">
            {LIFECYCLE_STAGES.map((stage, i) => {
              const isActive = stage === activeStage
              const isPast = LIFECYCLE_STAGES.indexOf(activeStage) > i
              return (
                <div key={stage} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all duration-300 ${
                    isActive ? 'ring-2 ring-offset-1' : ''
                  }`} style={{
                    backgroundColor: isActive || isPast ? LIFECYCLE_COLORS[stage] : '#DDE1E7',
                    ...(isActive ? { ringColor: LIFECYCLE_COLORS[stage] } : {})
                  }} />
                  <span className={`text-[12px] ${isActive ? 'font-semibold text-[#0B1F3A]' : isPast ? 'text-[#64748B]' : 'text-[#CBD2D9]'}`}>
                    {stage}
                  </span>
                  {isActive && <span className="text-[10px] font-mono text-[#C9A227] font-medium">← current</span>}
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // Dashboard: donut chart of stage distribution
  if (stageCounts) {
    const total = stageCounts.reduce((s, c) => s + c.count, 0)
    if (total === 0) return <div style={{ width: size, height: size }} className="flex items-center justify-center text-[12px] text-[#64748B]">No policies</div>

    let cumulativeAngle = -90 // start at top
    const segments = stageCounts
      .filter(s => s.count > 0)
      .map((s) => {
        const fraction = s.count / total
        const startAngle = cumulativeAngle
        cumulativeAngle += fraction * 360
        return { ...s, fraction, startAngle, endAngle: cumulativeAngle }
      })

    const toRad = (deg: number) => (deg * Math.PI) / 180
    const arcPath = (start: number, end: number, radius: number) => {
      const x1 = cx + radius * Math.cos(toRad(start))
      const y1 = cy + radius * Math.sin(toRad(start))
      const x2 = cx + radius * Math.cos(toRad(end))
      const y2 = cy + radius * Math.sin(toRad(end))
      const largeArc = end - start > 180 ? 1 : 0
      return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`
    }

    return (
      <div className="flex items-start gap-6 flex-wrap">
        <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size}>
            {/* Track */}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#EEF0F3" strokeWidth={strokeWidth} />
            {segments.map((seg) => (
              <path
                key={seg.stage}
                d={arcPath(seg.startAngle, seg.endAngle - 0.5, r)}
                fill="none"
                stroke={LIFECYCLE_COLORS[seg.stage as LifecycleStage]}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.8s ease' }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-display text-[22px] font-bold text-[#0B1F3A] leading-none">{total}</span>
            <span className="text-[11px] text-[#64748B] mt-0.5 tracking-wide">policies</span>
          </div>
        </div>

        {showLegend && (
          <div className="flex flex-col gap-2 pt-1">
            {stageCounts.map((s) => (
              <div key={s.stage} className="flex items-center gap-2 min-w-[120px]">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: LIFECYCLE_COLORS[s.stage as LifecycleStage] }} />
                <span className="text-[12px] text-[#64748B]">{s.stage}</span>
                <span className="text-[12px] font-mono font-medium text-[#0B1F3A] ml-auto">{s.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return null
}
