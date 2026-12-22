import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { socials } from '@/features/footer/footer-data'

// Same TikTok account as the footer (single source: footer-data.ts)
const TIKTOK_URL = socials.find((s) => s.label === 'TikTok')?.href ?? 'https://www.tiktok.com/@heavensdewmontessori'
const TIKTOK_HANDLE = TIKTOK_URL.split('@').pop()

/** "Follow Along" band at the bottom of the gallery (TikTok), on the same light grey as the page banner. */
export function GalleryFollowSection() {
    return (
        <section aria-labelledby="gallery-follow-heading" className="page-section relative overflow-hidden bg-muted">
            <span
                className="pointer-events-none absolute -right-4 bottom-0 select-none font-display font-bold italic leading-none text-foreground/[0.04]"
                style={{ fontSize: 'clamp(10rem, 22vw, 20rem)' }}
                aria-hidden="true"
            >
                @
            </span>
            <div className="site-container relative">
                <AnimateInView yOffset={20} duration={0.8} once>
                    <SectionTag label="Follow Along" className="mb-6" />
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <h2 id="gallery-follow-heading" className="section-title">
                                More on <span className="text-secondary">TikTok</span>
                            </h2>
                            <a
                                href={TIKTOK_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mb-5 mt-2 inline-block font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-foreground/60 underline-offset-[6px] decoration-secondary decoration-2 transition-colors hover:text-foreground hover:underline"
                            >
                                @{TIKTOK_HANDLE}<span className="sr-only"> on TikTok (opens in a new tab)</span>
                            </a>
                            <p className="max-w-[420px] text-[0.95rem] leading-relaxed text-foreground/70">
                                For more reels and daily school short videos, follow
                                HDM Heaven&apos;s Dew Montessori on TikTok.
                            </p>
                        </div>
                        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                            <a
                                href={TIKTOK_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
                            >
                                Follow on TikTok<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            <Link
                                href="/news-&-announcements"
                                className="group inline-flex min-h-11 items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/75 transition-colors duration-200 hover:text-foreground"
                            >
                                Read our news
                                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </AnimateInView>
            </div>
        </section>
    )
}
