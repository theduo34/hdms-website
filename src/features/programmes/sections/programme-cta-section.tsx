import { CTAButton } from "@/components/shared/cta-button"
import type { Programme } from "@/features/programmes"

/** Closing band on the banner grey: invitation to apply for this programme. */
export function ProgrammeCtaSection({ programme, years }: { programme: Programme; years: string }) {

  return (
    <section aria-labelledby={`${programme.id}-cta`} className="-mx-4 rounded-none bg-muted px-4 py-12 md:-mx-8 md:rounded-3xl md:px-12 md:py-14 lg:mx-0">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 id={`${programme.id}-cta`} className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.1] text-foreground">
            Ready to Give Your Child the
            <br />
            <span className="text-secondary">Perfect Start?</span>
          </h2>
          <p className="mt-4 text-[1rem] text-foreground/70">
            Admissions open for the {years.replace(' / ', '/')} academic year. Limited spaces available.
          </p>
        </div>
        <CTAButton href={programme.ctaHref} variant="secondary" className="shrink-0 whitespace-nowrap">
          {programme.ctaLabel}
        </CTAButton>
      </div>
    </section>
  )
}
