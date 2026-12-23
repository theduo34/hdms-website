import { getAcademicYear } from '@/lib/utils'
import { SectionTag } from '@/components/shared/section-tag'
import type { AcademicTerm } from './calender'

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatShort(dateStr: string): string {
    const d = new Date(`${dateStr}T00:00:00`)
    return `${d.getDate()} ${SHORT[d.getMonth()]} ${d.getFullYear()}`
}

/** Term dates on the banner grey: each term or break as a plain row, the current term marked. */
export function CalenderTermStrip({ terms }: { terms: AcademicTerm[] }) {
    const { label } = getAcademicYear()
    if (terms.length === 0) return null

    return (
        <section className="mt-10 bg-muted md:mt-14" aria-labelledby="term-dates-heading">
            <div className="site-container page-section grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
                <div>
                    <SectionTag label={label} />
                    <h2 id="term-dates-heading" className="section-title">
                        Term <span className="text-secondary">Dates.</span>
                    </h2>
                </div>
                <dl className="border-t border-foreground/15">
                    {terms.map((term) => (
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
            </div>
        </section>
    )
}
