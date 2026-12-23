import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TermRow, TermSpotlight } from './news'

const SPOTLIGHT_LABEL = { current: 'Current term', upcoming: 'Next term', past: 'Last term' } as const

/**
 * Term dates built around today: a highlighted panel for the current term (with a week progress bar),
 * or the next term (days to go), or the last term when the year's dates have all passed.
 * Then the year's terms as a short list, past ones faded.
 */
export function TermDatesCard({ termDates, spotlight }: { termDates: TermRow[]; spotlight: TermSpotlight | null }) {
    return (
        <div className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 md:p-10">
            <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted"><CalendarDays className="size-4.5" aria-hidden="true" /></span>
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/60">Academic Calendar</p>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">Term Dates</h3>
                </div>
            </div>
            <p className="mb-6 text-[0.95rem] leading-relaxed text-foreground/70">
                Public holidays within term time are observed as school holidays.
            </p>

            {!spotlight ? (
                <p className="text-[0.95rem] text-foreground/70">Term dates will be published soon.</p>
            ) : (
                <>
                    {/* Highlight */}
                    <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
                        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-secondary">{SPOTLIGHT_LABEL[spotlight.term.status]}</p>
                        <p className="mt-2 font-display text-[1.75rem] font-bold leading-tight">{spotlight.term.name}</p>
                        <p className="mt-1 text-[0.95rem] text-primary-foreground/80">{spotlight.term.range} · {spotlight.term.duration}</p>

                        {spotlight.week !== undefined && spotlight.weeks !== undefined && (
                            <div className="mt-5">
                                <div className="mb-2 flex justify-between text-[13px] text-primary-foreground/80">
                                    <span>Week {spotlight.week} of {spotlight.weeks}</span>
                                    <span>{Math.round((spotlight.week / spotlight.weeks) * 100)}%</span>
                                </div>
                                <div
                                    role="progressbar"
                                    aria-label="Progress through the term"
                                    aria-valuemin={0}
                                    aria-valuemax={spotlight.weeks}
                                    aria-valuenow={spotlight.week}
                                    aria-valuetext={`Week ${spotlight.week} of ${spotlight.weeks}`}
                                    className="h-2 overflow-hidden rounded-full bg-primary-foreground/15"
                                >
                                    <div className="h-full rounded-full bg-secondary" style={{ width: `${(spotlight.week / spotlight.weeks) * 100}%` }} />
                                </div>
                            </div>
                        )}
                        {spotlight.daysToStart !== undefined && (
                            <p className="mt-4 text-[0.95rem] font-semibold text-secondary">
                                Starts in {spotlight.daysToStart} day{spotlight.daysToStart === 1 ? '' : 's'}
                            </p>
                        )}
                        {spotlight.term.status === 'past' && (
                            <p className="mt-4 text-[0.95rem] text-primary-foreground/80">New term dates will be posted soon.</p>
                        )}
                    </div>

                    {/* The year at a glance */}
                    <ul className="mt-6 divide-y divide-border">
                        {termDates.map((t) => (
                            <li
                                key={t.name}
                                className={cn('flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-[0.95rem]', t.status === 'past' && 'text-foreground/45')}
                            >
                                <span className={cn('flex items-center gap-2 font-medium', t.isBreak && 'italic font-normal')}>
                                    {t.status === 'current' && <span aria-hidden="true" className="size-2 rounded-full bg-secondary" />}
                                    {t.name}
                                    {t.status === 'current' && <span className="sr-only"> (now)</span>}
                                </span>
                                <span className="tabular-nums text-foreground/70">
                                    {t.range} <span className="text-foreground/50">· {t.duration}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <Link
                href="/calender"
                className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-foreground"
            >
                View full calendar <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
        </div>
    )
}
