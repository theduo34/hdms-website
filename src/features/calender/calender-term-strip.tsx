import { SectionTag } from '@/components/shared/section-tag'
import type { AcademicTerm } from './calender'

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatShort(dateStr: string): string {
    const d = new Date(`${dateStr}T00:00:00`)
    return `${d.getDate()} ${SHORT[d.getMonth()]} ${d.getFullYear()}`
}

/**
 * Term dates on the banner grey: the current and coming terms as plain rows, the current one marked.
 * Finished terms are left out; when none are left it says the next dates are on their way.
 */
export function CalenderTermStrip({ terms, label }: { terms: AcademicTerm[]; label: string }) {
    const shown = terms.filter((t) => !t.isPast)

    return (
        <section className="mt-10 bg-muted md:mt-14" aria-labelledby="term-dates-heading">
            <div className="site-container page-section grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
                <div>
                    <SectionTag label={label} />
                    <h2 id="term-dates-heading" className="section-title">
                        Term <span className="text-secondary">Dates.</span>
                    </h2>
                </div>
                {shown.length === 0 ? (
                    <div className="self-end border-t border-foreground/15 pt-6">
                        <p className="font-display text-[1.6rem] font-bold leading-tight text-foreground">
                            New term dates <span className="text-secondary">coming soon.</span>
                        </p>
                        <p className="mt-3 max-w-[48ch] text-[0.98rem] leading-[1.75] text-foreground/75">
                            The dates for the next terms will be posted here as soon as they are confirmed. For anything urgent, please contact the school office.
                        </p>
                    </div>
                ) : (
                <dl className="border-t border-foreground/15">
                    {shown.map((term) => (
                        <div key={term.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-foreground/15 py-5">
                            <dt className={term.isBreak ? 'text-[1.05rem] text-foreground/70' : 'font-display text-[1.35rem] font-bold leading-tight text-foreground'}>
                                {term.name}
                                {term.isCurrent && (
                                    <span className="ml-3 rounded-full bg-secondary px-2.5 py-0.5 align-middle font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-secondary-foreground">
                                        Current
                                    </span>
                                )}
                            </dt>
                            <dd className="text-[0.98rem] tabular-nums text-foreground/75">
                                {formatShort(term.startDate)} – {formatShort(term.endDate)}
                            </dd>
                        </div>
                    ))}
                </dl>
                )}
            </div>
        </section>
    )
}
