import { SectionTag } from "@/components/shared/section-tag"
import type { Programme } from "@/features/programmes"

/** What the programme covers: subject and a sentence each, in three columns of plain text. */
export function ProgrammeCurriculumSection({ programme }: { programme: Programme }) {
  return (
    <section aria-labelledby={`${programme.id}-curriculum`} className="page-section border-t border-border">
      <div className="section-head">
        <SectionTag label="Curriculum" />
        <h2 id={`${programme.id}-curriculum`} className="section-title">
          What Your Child <span className="text-secondary">Will Explore</span>
        </h2>
      </div>
      <ul className="grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {programme.curriculum.map((item) => (
          <li key={item.title} className="border-t border-border py-6">
            <h3 className="mb-2 font-heading text-[1.1rem] font-semibold tracking-tight text-foreground">{item.title}</h3>
            <p className="text-[0.98rem] leading-[1.7] text-foreground/75">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
