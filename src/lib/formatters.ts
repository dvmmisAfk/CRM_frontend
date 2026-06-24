import { format, formatDistanceToNow, differenceInDays } from 'date-fns'

export const formatCurrency = (amount: number, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount)

export const formatDate = (date: string | Date) =>
  format(new Date(date), 'MMM d, yyyy')

export const formatDateTime = (date: string | Date) =>
  format(new Date(date), 'MMM d, yyyy · HH:mm')

export const formatTimeAgo = (date: string | Date) =>
  formatDistanceToNow(new Date(date), { addSuffix: true })

export const daysUntil = (date: string | Date) =>
  differenceInDays(new Date(date), new Date())

export const formatPolicyNumber = (id: string) =>
  `POL-${id.slice(0, 8).toUpperCase()}`

export const formatPercent = (value: number) =>
  `${Math.round(value * 100)}%`
