import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'

const TZ = 'Africa/Accra'

export interface OpenDayInfo {
    /** Calendar event id (sample rows start with "sample-") */
    id: string
    /** ISO date, e.g. 2027-01-23 */
    date: string
    weekday: string
    day: string
    month: string
    year: string
    /** "9:00 AM – 12:00 PM", or null when not set */
    time: string | null
    location: string | null
    daysAway: number
    /** Link that adds the Open Day to the visitor's Google Calendar */
    calendarUrl: string
}

type Row = { id: string; title: string; date: string; time: string | null; end_time: string | null; location: string | null; description: string | null }

/** "09:00" → "9:00 AM"; "9:00 AM" stays as it is. */
function prettyTime(t: string | null) {
    if (!t) return null
    const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim())
    if (!m) return t.trim()
    const h = Number(m[1])
    return `${h % 12 || 12}:${m[2]} ${h < 12 ? 'AM' : 'PM'}`
}

/** Today in Ghana as YYYY-MM-DD. */
const todayInGhana = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ })

/**
 * The next Open Day from the school calendar (an event whose title contains "Open Day", today or later).
 * Staff manage it in Admin → Calendar; null when none is scheduled.
 */
export const getNextOpenDay = cache(async (): Promise<OpenDayInfo | null> => {
    const today = todayInGhana()
    const { data, error } = await createPublicClient()
        .from('calendar_events')
        .select('id, title, date, time, end_time, location, description')
        .ilike('title', '%open day%')
        .gte('date', today)
        .order('date', { ascending: true })
        .limit(1)
    if (error) {
        console.error('open day:', error.message)
        return null
    }
    const row = (data as unknown as Row[] | null)?.[0]
    if (!row) return null

    const d = new Date(`${row.date}T12:00:00Z`)
    const fmt = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', { ...o, timeZone: TZ })
    const start = prettyTime(row.time)
    const end = prettyTime(row.end_time)
    const compact = row.date.replaceAll('-', '')
    // Google Calendar all-day events end on the following day (exclusive)
    const next = new Date(Date.parse(row.date) + 864e5).toISOString().slice(0, 10).replaceAll('-', '')

    return {
        id: row.id,
        date: row.date,
        weekday: fmt({ weekday: 'long' }),
        day: fmt({ day: 'numeric' }),
        month: fmt({ month: 'long' }),
        year: fmt({ year: 'numeric' }),
        time: start ? (end ? `${start} – ${end}` : start) : null,
        location: row.location,
        daysAway: Math.round((Date.parse(row.date) - Date.parse(today)) / 864e5),
        calendarUrl:
            'https://calendar.google.com/calendar/render?action=TEMPLATE' +
            `&text=${encodeURIComponent(`${row.title} - HDM Heaven's Dew Montessori`)}` +
            `&dates=${compact}/${next}` +
            `&location=${encodeURIComponent(row.location ? `${row.location}, Koforidua` : 'Koforidua, Ghana')}`,
    }
})
