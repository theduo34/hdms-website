import { servicePhilosophyQuote } from "./community"

/** The service philosophy as a large serif quote. */
export function ServicePhilosophySection() {
  return (
    <section aria-label="Service philosophy quote" className="site-container page-section">
      <figure className="max-w-5xl">
        <blockquote>
          <p className="font-display text-[clamp(1.8rem,4vw,3.3rem)] font-bold italic leading-[1.15] text-foreground">&ldquo;{servicePhilosophyQuote}&rdquo;</p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/70">
          <span aria-hidden="true" className="block h-px w-6 bg-secondary" />
          HDM Service and Outreach Philosophy
        </figcaption>
      </figure>
    </section>
  )
}
