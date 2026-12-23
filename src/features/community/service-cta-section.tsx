import { CTAButton } from "@/components/shared/cta-button"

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
          <CTAButton href="/contact" variant="secondary">Contact Us</CTAButton>
          <CTAButton href="/community/parents#pta" variant="outline-white" className="border-foreground/25 text-foreground hover:border-foreground/60 hover:bg-transparent hover:text-foreground">
            Join the PTA
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
