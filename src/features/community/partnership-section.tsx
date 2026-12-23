import { partnershipPillars } from "./community"

/** Parents are Partners: three principles as plain text in three columns. */
export function PartnershipSection() {
  return (
    <section aria-labelledby="partnership-heading" className="site-container page-section">
      <h2 id="partnership-heading" className="section-title section-head">
        Parents are <span className="text-secondary">Partners.</span>
      </h2>
      <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-3">
        {partnershipPillars.map((pillar) => (
          <li key={pillar.title} className="border-t border-border py-6">
            <h3 className="font-heading text-[1.25rem] font-semibold tracking-tight text-foreground">{pillar.title}</h3>
            <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{pillar.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
