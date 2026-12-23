import { CalendarDays, Clock, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCategoryStyle, type CalendarEvent } from './calender'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function formatDate(dateStr: string): string {
    const d = new Date(`${dateStr}T00:00:00`)
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** Body of the event pop-up: category, date, time, place and description. The title is rendered by the pop-up. */
export function CalenderEventDetails({ event }: { event: CalendarEvent }) {
    const style = getCategoryStyle(event.category)
    return (
        <>
            <dl className="mt-5 flex flex-col gap-3 border-y border-border py-5 text-[0.98rem] text-foreground/80">
                <div className="flex items-center gap-3">
                    <dt className="sr-only">Date</dt>
                    <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                    <dd>
                        {formatDate(event.date)}
                        {event.endDate && event.endDate !== event.date ? ` – ${formatDate(event.endDate)}` : ''}
                    </dd>
                </div>
                {(event.time || event.isAllDay) && (
                    <div className="flex items-center gap-3">
                        <dt className="sr-only">Time</dt>
                        <Clock className="size-4 shrink-0" aria-hidden="true" />
                        <dd>{event.isAllDay ? 'All Day' : `${event.time}${event.endTime ? ` – ${event.endTime}` : ''}`}</dd>
                    </div>
                )}
                {event.location && (
                    <div className="flex items-center gap-3">
                        <dt className="sr-only">Location</dt>
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        <dd>{event.location}</dd>
                    </div>
                )}
                <div className="flex items-center gap-3">
                    <dt className="sr-only">Category</dt>
                    <dd className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', style.badge)}>
                        <span className={cn('size-1.5 shrink-0 rounded-full', style.dot)} aria-hidden="true" />
                        {event.categoryLabel}
                    </dd>
                </div>
            </dl>
            {event.description && <p className="mt-5 text-[1rem] leading-[1.8] text-foreground/80">{event.description}</p>}
        </>
    )
}
