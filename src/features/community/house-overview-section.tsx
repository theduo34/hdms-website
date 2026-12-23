import { houses } from "@/features/about-us/about"
import { houseSystemIntro } from "./community"

/** House System introduction: title, description and the school's four real houses. */
export function HouseOverviewSection() {
  return (
    <section aria-labelledby="house-overview-heading" className="site-container page-section">
      <h2 id="house-overview-heading" className="section-title section-head">
        {houseSystemIntro.headline} <span className="text-secondary">{houseSystemIntro.headlineAccent}</span>
      </h2>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <p className="max-w-[60ch] text-[1.02rem] leading-[1.8] text-foreground/75">{houseSystemIntro.description}</p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 self-start">
          {houses.map((house) => (
            <li key={house.id} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-9 shrink-0 rounded-full" style={{ backgroundColor: house.bgColor }} />
              <span className="font-heading text-[1.05rem] font-semibold text-foreground">{house.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
