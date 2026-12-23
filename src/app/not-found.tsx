import type { Metadata } from "next"
import Link from "next/link"
import { SectionTag } from "@/components/shared/section-tag"

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false },
}

/** 404 for the whole site, including news articles that don't exist (notFound()). */
export default function NotFound() {
    return (
        <main className="flex min-h-screen w-full items-center bg-background">
            <div className="site-container py-32">
                <SectionTag label="Error 404" />
                <h1 className="section-title">
                    Page not <span className="text-secondary">found.</span>
                </h1>
                <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-foreground/75">
                    The page you are looking for has moved or no longer exists.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                    <Link
                        href="/"
                        className="inline-flex min-h-11 items-center rounded-full bg-secondary px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        Back to home
                    </Link>
                    <Link
                        href="/news-&-announcements"
                        className="inline-flex min-h-11 items-center rounded-full border border-foreground/20 px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        News &amp; Announcements
                    </Link>
                </div>
            </div>
        </main>
    )
}
