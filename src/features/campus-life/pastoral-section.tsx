import { SectionHead } from "@/components/shared/section-head"
import { pastoralPillars } from "./campus-life"

/** Pastoral care: three ways the school looks after each child, as plain text in three columns. */
export function PastoralSection() {
  return (
    <section id="pastoral" aria-labelledby="pastoral-heading" className="site-container page-section">
      <SectionHead id="pastoral-heading" label="Pastoral Care" title={<>A Community That <span className="text-secondary">Holds Every Child.</span></>} />
      <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-3">
        {pastoralPillars.map((pillar) => (
          <li key={pillar.title} className="border-t border-border py-6">
            <h3 className="font-heading text-[1.25rem] font-semibold tracking-tight text-foreground">{pillar.title}</h3>
            <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{pillar.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
