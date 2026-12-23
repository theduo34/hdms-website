import { SectionHead } from "@/components/shared/section-head"
import { involvementWays } from "./community"

/** Five ways to get involved, as a plain list of title + text rows. */
export function GetInvolvedSection() {
  return (
    <section aria-labelledby="get-involved-heading" className="site-container page-section">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHead id="get-involved-heading" label="How to Get Involved" title={<>Five Ways to Be <span className="text-secondary">Part of HDM.</span></>} className="lg:mb-0" />
        <ul className="border-t border-border">
          {involvementWays.map((way) => (
            <li key={way.title} className="border-b border-border py-6">
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{way.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{way.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
