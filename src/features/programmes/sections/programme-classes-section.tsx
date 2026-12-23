import { SectionTag } from "@/components/shared/section-tag"
import type { Programme } from "@/features/programmes"

/** Each class with its gem name and sections, one row each. */
export function ProgrammeClassesSection({ programme }: { programme: Programme }) {
  if (programme.classes.length === 0) return null

  return (
    <section aria-labelledby={`${programme.id}-classes`} className="page-section border-t border-border">
      <div className="section-head">
        <SectionTag label="Class Structure" />
        <h2 id={`${programme.id}-classes`} className="section-title">
          Our Class <span className="text-secondary">Structure</span>
        </h2>
      </div>
      <ul className="border-t border-border">
        {programme.classes.map((cls) => (
          <li key={cls.name} className="flex flex-col gap-1.5 border-b border-border py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h3 className="font-heading text-[1.15rem] font-semibold tracking-tight text-foreground">
              {cls.name}
              {cls.gemName && <span className="ml-2 font-sans text-[0.95rem] font-normal text-foreground/60">({cls.gemName})</span>}
            </h3>
            {cls.sections && (
              <p className="text-[0.95rem] text-foreground/70">
                {cls.sectionCount} Sections
                <span className="text-foreground/40"> · </span>
                {cls.sections.join(", ")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
