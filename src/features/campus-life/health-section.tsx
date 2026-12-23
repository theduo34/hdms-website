import { SectionHead } from "@/components/shared/section-head"
import { healthFacts } from "./campus-life"

/** Health and safety: title and intro, then the four facts as label + text rows. */
export function HealthSection() {
  return (
    <section id="health" aria-labelledby="health-heading" className="site-container page-section">
      <SectionHead
        id="health-heading"
        label="Health and Safety"
        title={<>Your Child&apos;s Safety is <span className="text-secondary">Our First Priority.</span></>}
        intro="Our campus is designed to be safe, secure, and supportive at every level. From qualified nursing staff to first-aid-trained teachers, we take every measure to protect the children in our care."
      />
      <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {healthFacts.map((fact) => (
          <div key={fact.label} className="border-t border-border py-6">
            <dt className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{fact.label}</dt>
            <dd className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
