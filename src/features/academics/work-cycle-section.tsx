import Image from "next/image"
import { SectionTag } from "@/components/shared/section-tag"
import { workCyclePillars } from "@/features/campus-life/campus-life"

const PHOTO = "https://res.cloudinary.com/dmd0h8mzp/image/upload/c_fill,ar_4:5,w_1000,q_auto,f_auto/v1/home5_iaxp6n"

/** The three-hour work cycle: a classroom photo beside the title and its three ideas as plain rows. */
export function WorkCycleSection() {
  return (
    <section id="work-cycle" aria-labelledby="work-cycle-heading" className="border-t border-border">
      <div className="site-container page-section grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted max-lg:aspect-[3/2]">
          <Image src={PHOTO} alt="Children working with Montessori materials in a classroom" fill unoptimized className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
        </div>
        <div>
          <SectionTag label="The Work Cycle" />
          <h2 id="work-cycle-heading" className="section-title">
            Three Hours.
            <br />
            <span className="text-secondary">Uninterrupted.</span>
          </h2>
          <ul className="mt-10 border-t border-border">
            {workCyclePillars.map((pillar) => (
              <li key={pillar.title} className="border-b border-border py-6">
                <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{pillar.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
