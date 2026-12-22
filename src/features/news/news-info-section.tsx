import Link from 'next/link'
import { ArrowRight, BellRing, CalendarDays } from 'lucide-react'
import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { cn } from '@/lib/utils'
import { NEWS_PATH, postHref, type Announcement, type TermRow } from './news'

interface Props {
    termDates: TermRow[]
    announcements: Announcement[]
    academicYear: string | null
}

const cell = 'border-b border-border/70 px-3 py-3 text-[0.9rem]'

/** Term dates and the latest announcements, side by side on a grey band. */
export function NewsInfoSection({ termDates, announcements, academicYear }: Props) {
    return (
        <section aria-labelledby="school-life-heading" className="page-section bg-muted">
            <div className="site-container">
                <AnimateInView yOffset={20} duration={0.7} once className="section-head">
                    <SectionTag label="School Life" />
                    <h2 id="school-life-heading" className="section-title">
                        Academic Year{academicYear && <> <span className="text-secondary">{academicYear}</span></>}
                    </h2>
                </AnimateInView>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <AnimateInView yOffset={24} duration={0.8} delay={0.05} once>
                        <div className="h-full rounded-2xl border border-border bg-background p-6 md:p-10">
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
                            {termDates.length === 0 ? (
                                <p className="text-[0.95rem] text-foreground/70">Term dates will be published soon.</p>
                            ) : (
                                <div className="-mx-3 overflow-x-auto">
                                    <table className="w-full min-w-120 border-collapse text-left">
                                        <caption className="sr-only">Term dates</caption>
                                        <thead>
                                            <tr>
                                                {['Term', 'Start', 'End', 'Duration'].map((h) => (
                                                    <th key={h} scope="col" className="border-b border-border px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/60">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {termDates.map((row) => (
                                                <tr key={row.name} className={cn(row.isCurrent && 'bg-secondary/10')}>
                                                    <th scope="row" className={cn(cell, 'font-medium text-foreground', row.isCurrent && 'font-semibold')}>
                                                        {row.name}
                                                        {row.isCurrent && <span className="ml-2 rounded-sm bg-secondary px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-[0.14em] text-secondary-foreground">Now</span>}
                                                    </th>
                                                    {row.isBreak ? (
                                                        <td colSpan={2} className={cn(cell, 'italic text-foreground/65')}>{row.end}</td>
                                                    ) : (
                                                        <>
                                                            <td className={cn(cell, 'text-foreground/75')}>{row.start}</td>
                                                            <td className={cn(cell, 'text-foreground/75')}>{row.end}</td>
                                                        </>
                                                    )}
                                                    <td className={cn(cell, 'text-foreground/75')}>{row.duration}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </AnimateInView>

                    <AnimateInView yOffset={24} duration={0.8} delay={0.12} once>
                        <div className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 md:p-10">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted"><BellRing className="size-4.5" aria-hidden="true" /></span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/60">Notices</p>
                                    <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                                        Latest <span className="text-secondary">Announcements</span>
                                    </h3>
                                </div>
                            </div>
                            <p className="mb-6 text-[0.95rem] leading-relaxed text-foreground/70">
                                Important notices for all current HDM families.
                            </p>

                            {announcements.length === 0 ? (
                                <p className="text-[0.95rem] text-foreground/70">No announcements at this time.</p>
                            ) : (
                                <ul className="flex flex-1 flex-col divide-y divide-border">
                                    {announcements.map((a) => (
                                        <li key={a.id}>
                                            <Link href={postHref(a.slug)} className="group -mx-3 flex flex-col gap-1.5 rounded-xl px-3 py-4 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                                <span className="font-heading text-[1rem] font-semibold leading-snug text-foreground">{a.headline}</span>
                                                {a.excerpt && <span className="line-clamp-2 text-[0.9rem] leading-relaxed text-foreground/70">{a.excerpt}</span>}
                                                <span className="mt-0.5 flex items-center justify-between">
                                                    <time dateTime={a.publishedAt} className="text-[13px] text-foreground/60">{a.date}</time>
                                                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <Link
                                href={`${NEWS_PATH}?filter=announcement`}
                                className="mt-6 inline-flex min-h-11 items-center self-start text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                            >
                                View all announcements
                            </Link>
                        </div>
                    </AnimateInView>
                </div>
            </div>
        </section>
    )
}
