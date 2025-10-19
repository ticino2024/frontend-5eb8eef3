import { format, formatDistanceToNow } from 'date-fns'

export const formatDate = (date: string | Date): string => {
  return format(new Date(date), 'MMMM d, yyyy')
}

export const formatDateTime = (date: string | Date): string => {
  return format(new Date(date), 'MMMM d, yyyy h:mm a')
}

export const formatRelativeTime = (date: string | Date): string => {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}
