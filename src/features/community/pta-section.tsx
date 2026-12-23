import { SectionHead } from "@/components/shared/section-head"
import { ptaFacts } from "./community"

/** The PTA on the banner grey: what it is, when it meets, what it does and how to join. */
export function PTASection() {
  return (
    <section id="pta" aria-labelledby="pta-heading" className="scroll-mt-24 bg-muted">
      <div className="site-container page-section">
        <SectionHead
          id="pta-heading"
          label="Parent-Teacher Association"
          title={<>The PTA <span className="text-secondary">at HDM.</span></>}
          intro="The PTA is the formal voice of our parent community. Every HDM parent is automatically a member, and active participation shapes the life of the school."
        />
        <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {ptaFacts.map((fact) => (
            <div key={fact.label} className="border-t border-foreground/15 py-6">
              <dt className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{fact.label}</dt>
              <dd className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
