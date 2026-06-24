import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  width?: string
}

export function Drawer({ open, onClose, title, subtitle, children, width = 'max-w-lg' }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-[#0B1F3A]/30" onClick={onClose} />
      <div className={`relative bg-white h-full ${width} w-full shadow-[−4px_0_24px_rgba(11,31,58,0.12)] flex flex-col`}>
        <div className="flex items-start justify-between p-5 border-b border-[#DDE1E7]">
          <div>
            <h2 className="text-[16px] font-semibold text-[#0B1F3A]">{title}</h2>
            {subtitle && <p className="text-[12px] text-[#64748B] mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="text-[#CBD2D9] hover:text-[#64748B] transition-colors mt-0.5">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {children}
        </div>
      </div>
    </div>
  )
}
