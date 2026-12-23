'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Clock, MapPin, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCategoryStyle, type CalendarEvent, type EventCategory } from './calender'

const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
]
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const EASE = [0.16, 1, 0.3, 1] as const
const PAGE_SIZE = 6

interface Props {
    currentMonth: Date
    events: CalendarEvent[]
    activeFilter: EventCategory | 'all'
    onEventClick: (event: CalendarEvent) => void
}

interface DayGroup {
    dateStr: string
    date: Date
    events: CalendarEvent[]
}

function groupByDate(events: CalendarEvent[], year: number, month: number): DayGroup[] {
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const groups: DayGroup[] = []
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
        const dayEvents = events.filter((ev) => (ev.endDate ? dateStr >= ev.date && dateStr <= ev.endDate : ev.date === dateStr))
        if (dayEvents.length > 0) groups.push({ dateStr, date: new Date(`${dateStr}T00:00:00`), events: dayEvents })
    }
    return groups
}

/** The month's events grouped by day: a large date on the left, the day's events as plain rows on the right. */
export function CalenderList({ currentMonth, events, activeFilter, onEventClick }: Props) {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()

    // Pagination resets whenever the month or filter changes
    const pageKey = `${year}-${month}-${activeFilter}`
    const [pagination, setPagination] = useState({ key: pageKey, count: PAGE_SIZE })
    const visibleCount = pagination.key === pageKey ? pagination.count : PAGE_SIZE

    const groups = useMemo(() => {
        const filtered = activeFilter === 'all' ? events : events.filter((e) => e.category === activeFilter)
        return groupByDate(filtered, year, month)
    }, [events, activeFilter, year, month])

    const visibleGroups = groups.slice(0, visibleCount)
    const hasMore = visibleCount < groups.length

    if (groups.length === 0) {
        return (
            <div className="site-container py-20 text-center">
                <p className="text-[1rem] text-foreground/70">No events scheduled for {MONTH_NAMES[month]} {year}.</p>
            </div>
        )
    }

    return (
        <div className="site-container py-8">
            <div className="max-w-4xl">
                <AnimatePresence mode="wait">
                    <motion.ol
                        key={pageKey}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="border-t border-border"
                    >
                        {visibleGroups.map(({ dateStr, date, events: dayEvents }) => (
                            <li key={dateStr} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-border py-6 md:grid-cols-[6rem_1fr] md:gap-8">
                                <time dateTime={dateStr} className="flex flex-col items-start pt-1">
                                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/60">{DAY_NAMES[date.getDay()]}</span>
                                    <span className="mt-0.5 font-display text-[2.6rem] font-bold leading-none text-foreground md:text-5xl">{date.getDate()}</span>
                                    <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/60">{MONTH_NAMES[date.getMonth()].slice(0, 3)}</span>
                                </time>

                                <ul className="flex flex-col divide-y divide-border">
                                    {dayEvents.map((ev) => {
                                        const style = getCategoryStyle(ev.category)
                                        return (
                                            <li key={ev.id} className="first:pt-0 last:pb-0 py-3">
                                                <button
                                                    type="button"
                                                    onClick={() => onEventClick(ev)}
                                                    className="group flex w-full flex-col gap-2 rounded-lg py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                                >
                                                    <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', style.badge)}>
                                                        <span className={cn('size-1.5 shrink-0 rounded-full', style.dot)} aria-hidden="true" />
                                                        {ev.categoryLabel}
                                                    </span>
                                                    <span className="font-heading text-[1.1rem] font-semibold leading-snug tracking-tight text-foreground underline-offset-4 decoration-secondary decoration-2 group-hover:underline">
                                                        {ev.title}
                                                    </span>
                                                    <span className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-foreground/70">
                                                        {(ev.time || ev.isAllDay) && (
                                                            <span className="flex items-center gap-1.5">
                                                                <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                                                                {ev.isAllDay ? 'All Day' : `${ev.time}${ev.endTime ? ` – ${ev.endTime}` : ''}`}
                                                            </span>
                                                        )}
                                                        {ev.location && (
                                                            <span className="flex items-center gap-1.5">
                                                                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                                                                {ev.location}
                                                            </span>
                                                        )}
                                                    </span>
                                                </button>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </li>
                        ))}
                    </motion.ol>
                </AnimatePresence>

                {hasMore && (
                    <div className="flex flex-col items-start gap-2 pt-6">
                        <button
                            type="button"
                            onClick={() => setPagination({ key: pageKey, count: visibleCount + PAGE_SIZE })}
                            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/20 px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50"
                        >
                            Show more ({groups.length - visibleCount} remaining)
                            <ChevronDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                        </button>
                        <span className="text-[12px] tabular-nums text-foreground/60">Showing {visibleGroups.length} of {groups.length} days</span>
                    </div>
                )}
            </div>
        </div>
    )
}
