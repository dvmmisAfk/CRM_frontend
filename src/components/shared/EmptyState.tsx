import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  action?: ReactNode
  icon?: ReactNode
}

export function EmptyState({ title, description, action, icon }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="mb-4 text-[#CBD2D9]">{icon}</div>}
      <h3 className="text-[15px] font-semibold text-[#0B1F3A] mb-1">{title}</h3>
      <p className="text-[13px] text-[#64748B] max-w-xs mb-4">{description}</p>
      {action}
    </div>
  )
}
