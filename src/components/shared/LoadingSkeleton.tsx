interface Props { rows?: number; cols?: number; className?: string }

export function LoadingSkeleton({ rows = 5, cols = 4, className = '' }: Props) {
  return (
    <div className={`animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 py-3 border-b border-[#DDE1E7]">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className={`h-4 bg-[#E9EEF4] rounded ${j === 0 ? 'w-32' : j === 1 ? 'w-24' : 'flex-1'}`} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function CardSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-[6px] p-4 h-24">
          <div className="h-3 w-20 bg-[#E9EEF4] rounded mb-3" />
          <div className="h-7 w-28 bg-[#E9EEF4] rounded" />
        </div>
      ))}
    </div>
  )
}
