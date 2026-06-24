import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Users, FileText, TrendingUp, Shield, DollarSign, MessageSquare, BarChart2 } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { MOCK_CLIENTS, MOCK_DEALS, MOCK_LEADS } from '@/mocks'

interface Result {
  type: 'client' | 'policy' | 'lead' | 'nav'
  label: string
  sub?: string
  path: string
  icon: React.ReactNode
}

const NAV_ITEMS: Result[] = [
  { type: 'nav', label: 'Dashboard', path: '/dashboard', icon: <BarChart2 size={14} /> },
  { type: 'nav', label: 'Clients', path: '/clients', icon: <Users size={14} /> },
  { type: 'nav', label: 'Leads', path: '/leads', icon: <TrendingUp size={14} /> },
  { type: 'nav', label: 'Policies', path: '/policies', icon: <Shield size={14} /> },
  { type: 'nav', label: 'Claims', path: '/claims', icon: <FileText size={14} /> },
  { type: 'nav', label: 'Commissions', path: '/commissions', icon: <DollarSign size={14} /> },
  { type: 'nav', label: 'Communications', path: '/communications', icon: <MessageSquare size={14} /> },
]

export function CommandBar() {
  const open = useUiStore((s) => s.commandBarOpen)
  const setOpen = useUiStore((s) => s.setCommandBarOpen)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) { setQuery(''); setActive(0); setTimeout(() => inputRef.current?.focus(), 50) }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setOpen(!open) }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, setOpen])

  const results = (() => {
    const q = query.toLowerCase()
    if (!q) return NAV_ITEMS

    const clients = MOCK_CLIENTS
      .filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
      .slice(0, 4)
      .map<Result>(c => ({ type: 'client', label: c.name, sub: c.email, path: `/clients/${c.id}`, icon: <Users size={14} /> }))

    const policies = MOCK_DEALS
      .filter(d => d.policy_number.toLowerCase().includes(q) || d.policy_type.toLowerCase().includes(q))
      .slice(0, 3)
      .map<Result>(d => ({ type: 'policy', label: d.policy_number, sub: d.policy_type, path: `/policies/${d.id}`, icon: <Shield size={14} /> }))

    const leads = MOCK_LEADS
      .filter(l => l.prospect_name.toLowerCase().includes(q) || l.prospect_email.toLowerCase().includes(q))
      .slice(0, 3)
      .map<Result>(l => ({ type: 'lead', label: l.prospect_name, sub: l.prospect_email, path: `/leads`, icon: <TrendingUp size={14} /> }))

    return [...clients, ...policies, ...leads, ...NAV_ITEMS.filter(n => n.label.toLowerCase().includes(q))]
  })()

  const select = (result: Result) => {
    navigate(result.path)
    setOpen(false)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
    if (e.key === 'Enter' && results[active]) select(results[active])
  }

  if (!open) return null

  const typeLabel: Record<string, string> = { client: 'Client', policy: 'Policy', lead: 'Lead', nav: 'Navigate' }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-[#0B1F3A]/40" onClick={() => setOpen(false)} />
      <div className="relative bg-white rounded-[8px] shadow-[0_8px_40px_rgba(11,31,58,0.22)] w-full max-w-lg mx-4">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#DDE1E7]">
          <Search size={15} className="text-[#64748B] flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
            onKeyDown={handleKey}
            placeholder="Search clients, policies, leads… or jump to a page"
            className="flex-1 text-[14px] text-[#11202E] placeholder-[#CBD2D9] focus:outline-none"
          />
          {query && <button onClick={() => setQuery('')} className="text-[#CBD2D9] hover:text-[#64748B]"><X size={14} /></button>}
          <kbd className="text-[11px] text-[#CBD2D9] border border-[#DDE1E7] rounded px-1.5 py-0.5 font-mono">Esc</kbd>
        </div>
        <div className="max-h-[360px] overflow-y-auto py-1">
          {results.length === 0 ? (
            <p className="text-[13px] text-[#64748B] text-center py-6">No results for "{query}"</p>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.type}-${r.label}-${i}`}
                onClick={() => select(r)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${active === i ? 'bg-[#F3F5F7]' : 'hover:bg-[#F8FAFC]'}`}
                onMouseEnter={() => setActive(i)}
              >
                <span className="text-[#64748B] flex-shrink-0">{r.icon}</span>
                <div className="flex-1 min-w-0">
                  <span className="text-[13px] text-[#11202E] font-medium">{r.label}</span>
                  {r.sub && <span className="text-[12px] text-[#64748B] ml-2">{r.sub}</span>}
                </div>
                <span className="text-[10px] text-[#CBD2D9] bg-[#F3F5F7] px-1.5 py-0.5 rounded">{typeLabel[r.type]}</span>
              </button>
            ))
          )}
        </div>
        <div className="px-4 py-2 border-t border-[#DDE1E7] flex items-center gap-4 text-[11px] text-[#CBD2D9]">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  )
}
