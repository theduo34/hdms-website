"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { getCategoryStyle, type CalendarEvent } from "@/features/calender/calender"
import { EventListItem } from "@/features/home/cards/event-list-item"
import {
  WEEKDAYS,
  addMonths,
  dayOfMonth,
  eventsOn,
  formatLongDay,
  formatMonthYear,
  monthGrid,
  startOfMonth,
} from "@/features/home/event-calendar"

/** How many months ahead visitors can page through. Matches the window the server loads. */
const MONTHS_AHEAD = 3
/** The landing page starts at the current month; past activities live on the full calendar (/calender). */
const MONTHS_BACK = 0

/**
 * Mini month calendar with event dots, beside the chosen day's events.
 * `today` comes from the server so the first render matches the static HTML.
 */
export function EventsCalendar({ events, today }: { events: CalendarEvent[]; today: string }) {
  const firstEventDay = events.find((e) => (e.endDate ?? e.date) >= today)
  const initialDay = firstEventDay ? (firstEventDay.date > today ? firstEventDay.date : today) : today

  const [selected, setSelected] = useState(initialDay)
  const [month, setMonth] = useState(startOfMonth(initialDay))

  const thisMonth = startOfMonth(today)
  const minMonth = addMonths(thisMonth, -MONTHS_BACK)
  const maxMonth = addMonths(thisMonth, MONTHS_AHEAD)
  const dayEvents = eventsOn(events, selected)
  const comingUp = dayEvents.length === 0 ? events.filter((e) => e.date > selected).slice(0, 3) : []

  const grid = monthGrid(month)

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      {/* Calendar */}
      <div className="rounded-3xl border border-border bg-background p-4 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground md:text-2xl" aria-live="polite">
            {formatMonthYear(month)}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMonth(addMonths(month, -1))}
              disabled={month <= minMonth}
              aria-label="Previous month"
              className="flex size-11 items-center justify-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setMonth(addMonths(month, 1))}
              disabled={month >= maxMonth}
              aria-label="Next month"
              className="flex size-11 items-center justify-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-x-1 gap-y-1.5" role="group" aria-label={`Days in ${formatMonthYear(month)}`}>
          {WEEKDAYS.map((d) => (
            <div key={d} aria-hidden="true" className="pb-1.5 text-center text-[11px] font-bold uppercase tracking-wider text-foreground/55">
              {d}
            </div>
          ))}
          {grid.map(({ iso, inMonth }) => {
            const list = eventsOn(events, iso)
            const isSelected = iso === selected
            const isToday = iso === today
            const label = `${formatLongDay(iso)}${list.length ? `, ${list.length} event${list.length > 1 ? "s" : ""}` : ", no events"}`
            return (
              <button
                key={iso}
                type="button"
                aria-label={label}
                aria-pressed={isSelected}
                onClick={() => setSelected(iso)}
                className={cn(
                  "relative flex h-10 flex-col items-center justify-center gap-0.5 rounded-lg md:h-11 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
                  inMonth ? "text-foreground" : "text-foreground/30",
                  isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  isToday && !isSelected && "ring-2 ring-inset ring-accent",
                )}
              >
                <span>{dayOfMonth(iso)}</span>
                {list.length > 0 && (
                  <span aria-hidden="true" className="flex gap-0.5">
                    {list.slice(0, 3).map((e) => (
                      <span
                        key={e.id}
                        className={cn("size-1.5 rounded-full", isSelected ? "bg-secondary" : getCategoryStyle(e.category).dot)}
                      />
                    ))}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Chosen day */}
      <div className="flex flex-col gap-4" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/60">
          {selected === today ? "Today" : "Selected day"}
        </p>
        <h3 className="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {formatLongDay(selected)}
        </h3>

        {dayEvents.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {dayEvents.map((e) => <EventListItem key={e.id} event={e} day={selected} />)}
          </ul>
        ) : (
          <>
            <p className="text-sm text-foreground/70">Nothing is scheduled on this day.</p>
            {comingUp.length > 0 && (
              <>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-foreground/60">Coming up next</p>
                <ul className="flex flex-col gap-3">
                  {comingUp.map((e) => <EventListItem key={e.id} event={e} />)}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}

