import type { ReactNode } from 'react'
import { useAuth } from '@/hooks/useAuth'
import type { Role } from '@/lib/constants'

interface Props {
  roles: Role[]
  children: ReactNode
  fallback?: ReactNode
}

export function RoleGate({ roles, children, fallback = null }: Props) {
  const { hasRole } = useAuth()
  if (!hasRole(roles)) return <>{fallback}</>
  return <>{children}</>
}
