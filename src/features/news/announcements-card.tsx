import Link from 'next/link'
import { ArrowRight, BellRing } from 'lucide-react'
import { NEWS_PATH, postHref, type Announcement } from './news'

/** The latest three announcements, with a link to all of them. */
export function AnnouncementsCard({ announcements }: { announcements: Announcement[] }) {
    return (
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
                                <time dateTime={a.publishedAt} className="text-[12px] uppercase tracking-[0.08em] text-foreground/60">{a.date}</time>
                                <span className="font-display text-[1.15rem] font-bold leading-snug text-foreground">{a.headline}</span>
                                {a.excerpt && <span className="line-clamp-2 text-[0.9rem] leading-relaxed text-foreground/70">{a.excerpt}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            <Link
                href={`${NEWS_PATH}?filter=announcement`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-foreground"
            >
                View all announcements <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
        </div>
    )
}
