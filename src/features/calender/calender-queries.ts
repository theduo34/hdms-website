import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'
import type { CalendarEventRow, AcademicTermRow } from '@/lib/supabase/types'
import { getSchoolYear, type SchoolYear } from '@/lib/academic-year'
import { calendarFilters, type AcademicTerm, type CalendarEvent, type CalendarFilter, type EventCategory } from './calender'

export interface CalendarData {
    events: CalendarEvent[]
    filters: CalendarFilter[]
    terms: AcademicTerm[]
    schoolYear: SchoolYear
}

/** All calendar events and terms, loaded on the server (fails soft to empty lists). */
export const getCalendarData = cache(async (): Promise<CalendarData> => {
    const db = createPublicClient()
    const [{ data: evRows, error: evErr }, { data: termRows, error: termErr }] = await Promise.all([
        db.from('calendar_events')
            .select('id, title, date, end_date, time, end_time, location, category, category_label, description, is_all_day, is_highlight')
            .order('date', { ascending: true }),
        db.from('academic_terms')
            .select('id, name, start_date, end_date, is_current, is_break')
            .order('start_date', { ascending: true }),
    ])
    if (evErr) console.error('calendar events:', evErr.message)
    if (termErr) console.error('calendar terms:', termErr.message)

    const events: CalendarEvent[] = ((evRows ?? []) as unknown as CalendarEventRow[]).map((row) => ({
        id: row.id,
        title: row.title,
        date: row.date,
        endDate: row.end_date ?? undefined,
        time: row.time ?? undefined,
        endTime: row.end_time ?? undefined,
        location: row.location ?? undefined,
        category: row.category as EventCategory,
        categoryLabel: row.category_label,
        description: row.description ?? undefined,
        isAllDay: row.is_all_day,
        isHighlight: row.is_highlight ?? undefined,
    }))

    // "Current" comes from today's date, not the stored flag, so it can never go stale
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Accra' })
    const terms: AcademicTerm[] = ((termRows ?? []) as unknown as AcademicTermRow[]).map((row) => ({
        id: row.id,
        name: row.name,
        startDate: row.start_date,
        endDate: row.end_date,
        isCurrent: today >= row.start_date && today <= row.end_date,
        isPast: row.end_date < today,
        isBreak: row.is_break,
    }))

    return { events, filters: calendarFilters, terms, schoolYear: await getSchoolYear() }
})
