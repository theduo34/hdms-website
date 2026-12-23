import Link from "next/link"
import { ArrowRight } from "lucide-react"

/** Closing band on the banner grey: contact the school or join the PTA. */
export function ServiceCTASection() {
  return (
    <section aria-labelledby="service-cta-heading" className="bg-muted">
      <div className="site-container page-section flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 id="service-cta-heading" className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.1] text-foreground">
            Be Part of the <span className="text-secondary">HDM Community.</span>
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1rem] leading-[1.75] text-foreground/75">
            Whether you are a prospective family, a current parent, or someone who shares our values, there is a place for you at HDM Heaven&apos;s Dew Montessori.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-secondary-foreground transition-colors hover:bg-secondary/85"
          >
            Contact Us
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href="/community/parents#pta"
            className="inline-flex min-h-12 items-center rounded-full border border-foreground/30 bg-transparent px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground hover:bg-background"
          >
            Join the PTA
          </Link>
        </div>
      </div>
    </section>
  )
}
