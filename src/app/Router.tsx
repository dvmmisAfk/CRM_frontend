import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppShell } from '@/components/shared/AppShell'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/features/auth/LoginPage'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { ClientsPage, ClientDetailPage } from '@/features/clients/ClientsPage'
import { LeadsPage } from '@/features/leads/LeadsPage'
import { PoliciesPage, PolicyDetailPage } from '@/features/policies/PoliciesPage'
import { ClaimsPage } from '@/features/claims/ClaimsPage'
import { CommissionsPage } from '@/features/commissions/CommissionsPage'
import { CommunicationsPage } from '@/features/communications/CommunicationsPage'
import { DocumentsPage } from '@/features/documents/DocumentsPage'
import { ReportsPage } from '@/features/reports/ReportsPage'
import { AdminPage } from '@/features/admin/AdminPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
})

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <AppShell>{children}</AppShell>
    </ProtectedRoute>
  )
}

export function AppRouter() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/dashboard" element={<AppLayout><DashboardPage /></AppLayout>} />
          <Route path="/clients" element={<AppLayout><ClientsPage /></AppLayout>} />
          <Route path="/clients/:id" element={<AppLayout><ClientDetailPage /></AppLayout>} />
          <Route path="/leads" element={<AppLayout><LeadsPage /></AppLayout>} />
          <Route path="/policies" element={<AppLayout><PoliciesPage /></AppLayout>} />
          <Route path="/policies/:id" element={<AppLayout><PolicyDetailPage /></AppLayout>} />
          <Route path="/claims" element={<AppLayout><ClaimsPage /></AppLayout>} />
          <Route path="/commissions" element={
            <AppLayout>
              <ProtectedRoute roles={['admin', 'broker', 'agent']}>
                <CommissionsPage />
              </ProtectedRoute>
            </AppLayout>
          } />
          <Route path="/communications" element={<AppLayout><CommunicationsPage /></AppLayout>} />
          <Route path="/documents" element={<AppLayout><DocumentsPage /></AppLayout>} />
          <Route path="/reports" element={
            <AppLayout>
              <ProtectedRoute roles={['admin', 'broker']}>
                <ReportsPage />
              </ProtectedRoute>
            </AppLayout>
          } />
          <Route path="/admin" element={
            <AppLayout>
              <ProtectedRoute roles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            </AppLayout>
          } />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
