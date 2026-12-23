import type { CalendarEvent } from "@/features/calender/calender"

/** Calendar maths for the home page's mini calendar. Dates are plain "YYYY-MM-DD" strings (Ghana is UTC+0). */

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const

export function toIso(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function parseIso(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`)
}

export function addMonths(monthIso: string, delta: number): string {
  const d = parseIso(monthIso)
  return toIso(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta, 1)))
}

export function startOfMonth(iso: string): string {
  return `${iso.slice(0, 7)}-01`
}

/** Fixed six-week grid of days for the month, weeks starting on Monday, padded with neighbouring days. */
export function monthGrid(monthIso: string): { iso: string; inMonth: boolean }[] {
  const first = parseIso(startOfMonth(monthIso))
  const month = first.getUTCMonth()
  const offset = (first.getUTCDay() + 6) % 7 // Monday = 0
  const start = new Date(first)
  start.setUTCDate(first.getUTCDate() - offset)

  // Always six weeks (42 days) so every month has the same height
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start)
    d.setUTCDate(start.getUTCDate() + i)
    return { iso: toIso(d), inMonth: d.getUTCMonth() === month }
  })
}

/** Whether an event (single or multi-day) is on the given day. */
export function isOnDay(event: CalendarEvent, iso: string): boolean {
  return event.date === iso || (!!event.endDate && event.date <= iso && iso <= event.endDate)
}

export function eventsOn(events: CalendarEvent[], iso: string): CalendarEvent[] {
  return events.filter((e) => isOnDay(e, iso))
}

const longDay = new Intl.DateTimeFormat("en-GH", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
const monthYear = new Intl.DateTimeFormat("en-GH", { month: "long", year: "numeric", timeZone: "UTC" })
const shortMonth = new Intl.DateTimeFormat("en-GH", { month: "short", timeZone: "UTC" })

export const formatLongDay = (iso: string) => longDay.format(parseIso(iso))
export const formatMonthYear = (iso: string) => monthYear.format(parseIso(iso))
export const formatShortMonth = (iso: string) => shortMonth.format(parseIso(iso))
export const dayOfMonth = (iso: string) => parseIso(iso).getUTCDate()

/** "19 Dec – 10 Jan" for an event that spans several days. */
export const formatSpan = (from: string, to: string) =>
  `${dayOfMonth(from)} ${formatShortMonth(from)} – ${dayOfMonth(to)} ${formatShortMonth(to)}`
