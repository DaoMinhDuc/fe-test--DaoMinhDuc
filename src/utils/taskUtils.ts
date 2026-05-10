import type { Task, TaskPriority, TaskStatus } from '../types/task'
export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'Todo',
  in_progress: 'In Progress',
  done: 'Done',
}
export const STATUS_COLORS: Record<TaskStatus, string> = {
  todo: 'default',
  in_progress: 'processing',
  done: 'success',
}
export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}
export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
}
export const generateId = (): string =>
  `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
export const formatDate = (dateStr?: string): string => {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
export const isOverdue = (dueDate?: string): boolean => {
  if (!dueDate) return false
  return new Date(dueDate) < new Date()
}
export const sortByCreatedAt = (tasks: Task[]): Task[] =>
  [...tasks].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
