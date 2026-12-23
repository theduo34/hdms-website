import { CalendarPlus } from 'lucide-react'
import type { OpenDayInfo } from './admissions-queries'

const whenText = (days: number) => (days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`)

/** The next Open Day as a large date: weekday, day, month and year, how far away it is, and "Add to calendar". */
export function OpenDayDate({ openDay }: { openDay: OpenDayInfo }) {
    return (
        <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-foreground/60">{openDay.weekday}</p>
            <p className="mt-1 flex items-end gap-4">
                <time dateTime={openDay.date} className="font-display text-[clamp(4.5rem,9vw,6.5rem)] font-bold leading-[0.85] text-foreground">
                    {openDay.day}
                </time>
                <span className="pb-1.5 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold leading-tight text-foreground">
                    {openDay.month}
                    <br />
                    <span className="text-foreground/50">{openDay.year}</span>
                </span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="rounded-full bg-secondary px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-secondary-foreground">
                    {whenText(openDay.daysAway)}
                </span>
                <a
                    href={openDay.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/75 underline-offset-4 hover:text-foreground hover:underline"
                >
                    <CalendarPlus className="size-4" aria-hidden="true" />
                    Add to calendar
                    <span className="sr-only"> (Google Calendar, opens in a new tab)</span>
                </a>
            </div>
        </div>
    )
}
