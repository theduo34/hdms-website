import Link from "next/link"
import { Clock, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import { getCategoryStyle, type CalendarEvent } from "@/features/calender/calender"
import { dayOfMonth, formatShortMonth } from "@/features/home/event-calendar"

function timeLabel(event: CalendarEvent) {
  if (event.isAllDay) return "All day"
  if (!event.time) return null
  return event.endTime ? `${event.time} – ${event.endTime}` : event.time
}

/** One event row: gold date block, title, time, place and category. */
export function EventListItem({ event }: { event: CalendarEvent }) {
  const style = getCategoryStyle(event.category)
  const time = timeLabel(event)

  return (
    <li className="relative flex gap-4 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/40">
      <div
        aria-hidden="true"
        className="flex size-14 shrink-0 flex-col items-center justify-center rounded-tl-2xl rounded-br-2xl bg-secondary text-secondary-foreground"
      >
        <span className="text-[10px] font-bold uppercase leading-none tracking-wider">{formatShortMonth(event.date)}</span>
        <span className="mt-0.5 text-2xl font-black leading-none">{dayOfMonth(event.date)}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h4 className="text-base font-bold leading-snug text-foreground">
          <Link
            href={`/calender?event=${event.id}`}
            className="after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {event.title}
          </Link>
        </h4>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-foreground/65">
          {time && (
            <span className="flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-3.5 shrink-0" />
              {time}
            </span>
          )}
          {event.location && (
            <span className="flex min-w-0 items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate">{event.location}</span>
            </span>
          )}
        </div>
        <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]", style.badge)}>
          <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", style.dot)} />
          {event.categoryLabel}
        </span>
      </div>
    </li>
  )
}
