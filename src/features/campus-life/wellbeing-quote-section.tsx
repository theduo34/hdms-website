/** The wellbeing promise as a large serif quote. */
export function WellbeingQuoteSection() {
  return (
    <section aria-label="Wellbeing philosophy quote" className="site-container page-section">
      <figure className="max-w-5xl">
        <blockquote>
          <p className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-bold italic leading-[1.12] text-foreground">
            &ldquo;Every child at HDM deserves to be <span className="text-secondary">seen</span>, <span className="text-secondary">known</span>, and{" "}
            <span className="text-secondary">cared for</span> - not just educated.&rdquo;
          </p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/70">
          <span aria-hidden="true" className="block h-px w-6 bg-secondary" />
          The HDM Wellbeing Promise
        </figcaption>
      </figure>
    </section>
  )
}
