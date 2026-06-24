import { create } from 'zustand'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message?: string
}

interface UiState {
  sidebarExpanded: boolean
  commandBarOpen: boolean
  aiPanelOpen: boolean
  toasts: Toast[]
  toggleSidebar: () => void
  setCommandBarOpen: (open: boolean) => void
  setAiPanelOpen: (open: boolean) => void
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

export const useUiStore = create<UiState>((set) => ({
  sidebarExpanded: true,
  commandBarOpen: false,
  aiPanelOpen: false,
  toasts: [],

  toggleSidebar: () => set((s) => ({ sidebarExpanded: !s.sidebarExpanded })),
  setCommandBarOpen: (open) => set({ commandBarOpen: open }),
  setAiPanelOpen: (open) => set({ aiPanelOpen: open }),

  addToast: (toast) => {
    const id = `toast_${Date.now()}`
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 5000)
  },

  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
