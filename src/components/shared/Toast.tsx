import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'

const icons = {
  success: <CheckCircle size={16} className="text-[#1F8A5F]" />,
  error: <AlertCircle size={16} className="text-[#D65A4A]" />,
  info: <Info size={16} className="text-[#1F3A5F]" />,
  warning: <AlertTriangle size={16} className="text-[#8B6914]" />,
}

const colors = {
  success: 'border-l-[#1F8A5F]',
  error: 'border-l-[#D65A4A]',
  info: 'border-l-[#1F3A5F]',
  warning: 'border-l-[#C9A227]',
}

export function ToastContainer() {
  const toasts = useUiStore((s) => s.toasts)
  const removeToast = useUiStore((s) => s.removeToast)

  if (!toasts.length) return null

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full">
      {toasts.map((t) => (
        <div key={t.id} className={`bg-white rounded-[6px] shadow-[0_4px_16px_rgba(11,31,58,0.14)] border-l-4 ${colors[t.type]} p-3 flex items-start gap-3 animate-in slide-in-from-right`}>
          <div className="flex-shrink-0 mt-0.5">{icons[t.type]}</div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-[#0B1F3A]">{t.title}</p>
            {t.message && <p className="text-[12px] text-[#64748B] mt-0.5">{t.message}</p>}
          </div>
          <button onClick={() => removeToast(t.id)} className="flex-shrink-0 text-[#CBD2D9] hover:text-[#64748B] transition-colors">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

export function useToast() {
  const addToast = useUiStore((s) => s.addToast)
  return {
    success: (title: string, message?: string) => addToast({ type: 'success', title, message }),
    error: (title: string, message?: string) => addToast({ type: 'error', title, message }),
    info: (title: string, message?: string) => addToast({ type: 'info', title, message }),
    warning: (title: string, message?: string) => addToast({ type: 'warning', title, message }),
  }
}
