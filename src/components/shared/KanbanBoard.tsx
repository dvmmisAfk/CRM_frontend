import type { ReactNode } from 'react'

export interface KanbanColumn<T> {
  id: string
  label: string
  color?: string
  items: T[]
}

interface Props<T> {
  columns: KanbanColumn<T>[]
  renderCard: (item: T) => ReactNode
  onDrop?: (itemId: string, columnId: string) => void
  className?: string
}

export function KanbanBoard<T extends { id: string }>({ columns, renderCard, className = '' }: Props<T>) {
  return (
    <div className={`flex gap-4 overflow-x-auto pb-4 min-h-[400px] ${className}`}>
      {columns.map((col) => (
        <div key={col.id} className="flex-shrink-0 w-[260px]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {col.color && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />}
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">{col.label}</h3>
            </div>
            <span className="text-[11px] font-mono font-medium text-[#64748B] bg-[#F3F5F7] px-1.5 py-0.5 rounded">
              {col.items.length}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {col.items.length === 0 ? (
              <div className="border border-dashed border-[#DDE1E7] rounded-[6px] p-4 text-center">
                <p className="text-[12px] text-[#CBD2D9]">No items</p>
              </div>
            ) : (
              col.items.map((item) => (
                <div key={item.id}>{renderCard(item)}</div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
