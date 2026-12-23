import { SectionTag } from "@/components/shared/section-tag"
import { clubActivities } from "@/features/programmes"

/** After School clubs in two lists (free and premium), each with the day it runs. */
export function ProgrammeClubsSection() {
  return (
    <section aria-labelledby="clubs-heading" className="page-section border-t border-border">
      <div className="section-head">
        <SectionTag label="Club Activities" />
        <h2 id="clubs-heading" className="section-title">
          Club <span className="text-secondary">Activities</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        {clubActivities.map((category) => (
          <div key={category.title}>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[1.6rem] font-bold leading-tight text-foreground">{category.title}</h3>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{category.day}</p>
            </div>
            <ul className="border-t border-border">
              {category.clubs.map((club) => (
                <li key={club.name} className="border-b border-border py-4">
                  <p className="font-heading text-[1.05rem] font-semibold text-foreground">{club.name}</p>
                  <p className="mt-0.5 text-[0.95rem] leading-[1.6] text-foreground/70">{club.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
