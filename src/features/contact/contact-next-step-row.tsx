import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

/** One next step as a full-width row: serif title, a short line, and an arrow that turns gold on hover. */
export function ContactNextStepRow({ href, label, description }: { href: string; label: string; description: string }) {
    return (
        <Link
            href={href}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] md:py-8"
        >
            <span className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight text-foreground underline-offset-[6px] decoration-secondary decoration-2 group-hover:underline">
                {label}
            </span>
            <span className="col-start-1 row-start-2 text-[0.95rem] leading-relaxed text-foreground/70 md:col-start-2 md:row-start-1">{description}</span>
            <span className="col-start-2 row-span-2 row-start-1 grid size-12 place-items-center rounded-full border border-foreground/15 transition-colors duration-300 group-hover:border-secondary group-hover:bg-secondary md:col-start-3 md:row-span-1">
                <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">Go there</span>
            </span>
        </Link>
    )
}
