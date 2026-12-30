/**
 * Local-timezone ISO date helpers (YYYY-MM-DD) to avoid UTC day shifts
 * and ensure date inputs always default to today's calendar date.
 */

export function formatLocalIsoDate(date: Date): string {
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export function getTodayIsoDate(): string {
  return formatLocalIsoDate(new Date())
}

export function parseLocalIsoDate(dateStr?: string): Date {
  if (!dateStr) {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
  }
  const parts = dateStr.split('-').map(Number)
  if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0)
  }
  const parsed = new Date(dateStr)
  return isNaN(parsed.getTime()) ? new Date() : parsed
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const d = parseLocalIsoDate(isoDate)
  d.setDate(d.getDate() + days)
  return formatLocalIsoDate(d)
}
