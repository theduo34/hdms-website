import { SectionHead } from "@/components/shared/section-head"
import { communityInitiatives } from "./community"

/** Community initiatives on the banner grey: four short items in two columns. */
export function InitiativesSection() {
  return (
    <section aria-labelledby="initiatives-heading" className="bg-muted">
      <div className="site-container page-section">
        <SectionHead
          id="initiatives-heading"
          label="Community Initiatives"
          title={<>How We <span className="text-secondary">Give Back.</span></>}
          intro="From environmental leadership to community outreach, HDM students learn that service is not an activity. It is a way of life."
        />
        <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {communityInitiatives.map((initiative) => (
            <li key={initiative.title} className="border-t border-foreground/15 py-6">
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{initiative.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{initiative.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
