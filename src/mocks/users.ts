import type { Role } from '@/lib/constants'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  team_id: string
  avatar_url?: string
  phone?: string
  created_at: string
  last_login?: string
  is_active: boolean
}

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Sarah Chen', email: 'sarah.chen@brokerage.com', role: 'admin', team_id: 'team1', phone: '+1 555 001 0001', created_at: '2023-01-10T09:00:00Z', last_login: '2026-06-24T08:15:00Z', is_active: true },
  { id: 'u2', name: 'Marcus Webb', email: 'marcus.webb@brokerage.com', role: 'broker', team_id: 'team1', phone: '+1 555 001 0002', created_at: '2023-02-15T09:00:00Z', last_login: '2026-06-24T07:45:00Z', is_active: true },
  { id: 'u3', name: 'Priya Nair', email: 'priya.nair@brokerage.com', role: 'agent', team_id: 'team1', phone: '+1 555 001 0003', created_at: '2023-03-20T09:00:00Z', last_login: '2026-06-24T09:10:00Z', is_active: true },
  { id: 'u4', name: 'Daniel Torres', email: 'daniel.torres@brokerage.com', role: 'agent', team_id: 'team2', phone: '+1 555 001 0004', created_at: '2023-04-12T09:00:00Z', last_login: '2026-06-23T16:30:00Z', is_active: true },
  { id: 'u5', name: 'Lisa Park', email: 'lisa.park@brokerage.com', role: 'support', team_id: 'team2', phone: '+1 555 001 0005', created_at: '2023-05-08T09:00:00Z', last_login: '2026-06-24T10:00:00Z', is_active: true },
  { id: 'u6', name: 'James Okafor', email: 'james.okafor@brokerage.com', role: 'agent', team_id: 'team1', phone: '+1 555 001 0006', created_at: '2023-06-01T09:00:00Z', last_login: '2026-06-22T14:20:00Z', is_active: true },
  { id: 'u7', name: 'Elena Vasquez', email: 'elena.vasquez@brokerage.com', role: 'broker', team_id: 'team2', phone: '+1 555 001 0007', created_at: '2023-07-15T09:00:00Z', last_login: '2026-06-24T11:30:00Z', is_active: true },
  { id: 'u8', name: 'Tom Bradley', email: 'tom.bradley@brokerage.com', role: 'agent', team_id: 'team2', phone: '+1 555 001 0008', created_at: '2023-08-22T09:00:00Z', last_login: '2026-06-21T09:45:00Z', is_active: false },
]

// Test credentials for each role
export const MOCK_CREDENTIALS: Record<string, { user: User; password: string }> = {
  'sarah.chen@brokerage.com': { user: MOCK_USERS[0], password: 'Admin1234!' },
  'marcus.webb@brokerage.com': { user: MOCK_USERS[1], password: 'Broker1234!' },
  'priya.nair@brokerage.com': { user: MOCK_USERS[2], password: 'Agent1234!' },
  'lisa.park@brokerage.com': { user: MOCK_USERS[4], password: 'Support1234!' },
}
