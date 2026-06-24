import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, TrendingUp, Shield, FileText,
  DollarSign, MessageSquare, FolderOpen, BarChart2, Settings,
  Search, Sparkles, LogOut, ChevronLeft, ChevronRight, Menu
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useUiStore } from '@/store/uiStore'
import { AIChatPanel } from './AIChatPanel'
import { CommandBar } from './CommandBar'
import { ToastContainer } from './Toast'
import type { Role } from '@/lib/constants'

interface NavItem {
  to: string
  label: string
  icon: ReactNode
  roles?: Role[]
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/clients', label: 'Clients', icon: <Users size={18} /> },
  { to: '/leads', label: 'Leads', icon: <TrendingUp size={18} /> },
  { to: '/policies', label: 'Policies', icon: <Shield size={18} /> },
  { to: '/claims', label: 'Claims', icon: <FileText size={18} /> },
  { to: '/commissions', label: 'Commissions', icon: <DollarSign size={18} />, roles: ['admin', 'broker', 'agent'] },
  { to: '/communications', label: 'Communications', icon: <MessageSquare size={18} /> },
  { to: '/documents', label: 'Documents', icon: <FolderOpen size={18} /> },
  { to: '/reports', label: 'Reports', icon: <BarChart2 size={18} />, roles: ['admin', 'broker'] },
  { to: '/admin', label: 'Admin', icon: <Settings size={18} />, roles: ['admin'] },
]

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout, hasRole } = useAuth()
  const { sidebarExpanded, toggleSidebar, setCommandBarOpen, setAiPanelOpen, aiPanelOpen } = useUiStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const visibleItems = NAV_ITEMS.filter(item => !item.roles || hasRole(item.roles))

  return (
    <div className="flex min-h-screen bg-[#F3F5F7]">
      {/* Left sidebar */}
      <aside className={`flex-shrink-0 bg-[#0B1F3A] flex flex-col transition-all duration-200 ${sidebarExpanded ? 'w-[200px]' : 'w-[56px]'} relative`}>
        {/* Logo area */}
        <div className={`flex items-center border-b border-white/10 h-[52px] ${sidebarExpanded ? 'px-4 gap-3' : 'justify-center'}`}>
          <div className="w-7 h-7 bg-[#C9A227] rounded-[4px] flex items-center justify-center flex-shrink-0">
            <Shield size={14} className="text-[#0B1F3A]" strokeWidth={2.5} />
          </div>
          {sidebarExpanded && <span className="font-display font-semibold text-[14px] text-white tracking-wide whitespace-nowrap">BrokerCRM</span>}
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden">
          {visibleItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={!sidebarExpanded ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 mx-2 rounded-[4px] transition-all duration-100 group mb-0.5 ${
                  isActive
                    ? 'bg-white/12 text-white'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/6'
                } ${!sidebarExpanded ? 'justify-center' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`flex-shrink-0 ${isActive ? 'text-[#C9A227]' : ''}`}>{item.icon}</span>
                  {sidebarExpanded && <span className="text-[13px] font-medium truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom: user + collapse */}
        <div className="border-t border-white/10 py-3">
          {user && sidebarExpanded && (
            <div className="px-4 mb-2">
              <p className="text-[12px] font-medium text-white/80 truncate">{user.name}</p>
              <p className="text-[11px] text-white/40 capitalize">{user.role}</p>
            </div>
          )}
          <div className={`flex ${sidebarExpanded ? 'px-3 gap-1' : 'flex-col items-center gap-1'}`}>
            <button
              onClick={handleLogout}
              title="Sign out"
              className="flex items-center gap-2 px-2 py-1.5 rounded-[4px] text-white/40 hover:text-white/80 hover:bg-white/6 transition-colors w-full"
            >
              <LogOut size={15} />
              {sidebarExpanded && <span className="text-[12px]">Sign out</span>}
            </button>
          </div>
          <button
            onClick={toggleSidebar}
            className="flex items-center justify-center mt-2 mx-auto w-6 h-6 rounded text-white/30 hover:text-white/60 transition-colors"
            title={sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarExpanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className={`flex-1 flex flex-col min-w-0 ${aiPanelOpen ? 'mr-[400px]' : ''} transition-all duration-200`}>
        {/* Top command bar */}
        <header className="bg-white border-b border-[#DDE1E7] h-[52px] flex items-center px-4 gap-3 flex-shrink-0">
          <button onClick={toggleSidebar} className="text-[#64748B] hover:text-[#0B1F3A] transition-colors md:hidden">
            <Menu size={18} />
          </button>
          <button
            onClick={() => setCommandBarOpen(true)}
            className="flex-1 flex items-center gap-2 max-w-sm bg-[#F3F5F7] border border-[#DDE1E7] rounded-[6px] px-3 py-1.5 text-[13px] text-[#CBD2D9] hover:border-[#CBD2D9] transition-colors cursor-pointer"
          >
            <Search size={13} />
            <span>Search clients, policies, leads…</span>
            <kbd className="ml-auto text-[10px] border border-[#DDE1E7] rounded px-1 py-0.5 font-mono text-[#CBD2D9]">⌘K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setAiPanelOpen(!aiPanelOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-medium transition-colors ${
                aiPanelOpen ? 'bg-[#0B1F3A] text-[#C9A227]' : 'text-[#64748B] hover:text-[#0B1F3A] hover:bg-[#F3F5F7]'
              }`}
            >
              <Sparkles size={13} />
              AI Assistant
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Overlays */}
      <CommandBar />
      <AIChatPanel />
      <ToastContainer />
    </div>
  )
}
