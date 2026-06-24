import type { ReactNode } from 'react'

interface Props {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'danger' | 'default'
  onConfirm: () => void
  onCancel: () => void
  children?: ReactNode
}

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', cancelLabel = 'Cancel', variant = 'default', onConfirm, onCancel }: Props) {
  if (!open) return null
  const btnClass = variant === 'danger'
    ? 'bg-[#D65A4A] hover:bg-[#C04A3A] text-white'
    : 'bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-[#0B1F3A]/40" onClick={onCancel} />
      <div className="relative bg-white rounded-[8px] shadow-[0_8px_32px_rgba(11,31,58,0.18)] w-full max-w-sm mx-4 p-6">
        <h2 className="text-[16px] font-semibold text-[#0B1F3A] mb-1">{title}</h2>
        <p className="text-[13px] text-[#64748B] mb-5">{description}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-4 py-2 text-[13px] font-medium text-[#64748B] border border-[#DDE1E7] rounded-[6px] hover:bg-[#F3F5F7] transition-colors">
            {cancelLabel}
          </button>
          <button onClick={onConfirm} className={`px-4 py-2 text-[13px] font-medium rounded-[6px] transition-colors ${btnClass}`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
