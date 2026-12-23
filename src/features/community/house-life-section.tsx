import { SectionHead } from "@/components/shared/section-head"
import { houseActivities } from "./community"

/** What the houses do through the year, as plain text in two columns on the banner grey. */
export function HouseLifeSection() {
  return (
    <section aria-labelledby="house-life-heading" className="bg-muted">
      <div className="site-container page-section">
        <SectionHead id="house-life-heading" label="House Activities" title={<>Life in <span className="text-secondary">the Houses.</span></>} />
        <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {houseActivities.map((activity) => (
            <li key={activity.title} className="border-t border-foreground/15 py-6">
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{activity.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{activity.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
