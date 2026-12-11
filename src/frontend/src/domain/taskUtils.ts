import type { SortDirection, Task } from './task'

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
}

export function sortByCreatedAt(tasks: Task[], direction: SortDirection): Task[] {
  const sorted = [...tasks].sort((a, b) => {
    const da = a.createdAt || ''
    const db = b.createdAt || ''
    if (da === db) return a.id.localeCompare(b.id)
    return da.localeCompare(db)
  })
  return direction === 'asc' ? sorted : sorted.reverse()
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

export function formatDateTimeBR(iso: string): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function nowIso(): string {
  return new Date().toISOString()
}

export function uid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`
}
