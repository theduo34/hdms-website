import { SectionTag } from "@/components/shared/section-tag"
import { mealsInfo } from "@/features/campus-life/campus-life"

/** Meals: title and intro on the left, the day's meals as plain rows on the right. */
export function MealsSection() {
  return (
    <section id="meals" aria-labelledby="meals-heading" className="bg-muted">
      <div className="site-container page-section grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionTag label="Nutrition at HDM" />
          <h2 id="meals-heading" className="section-title">
            Good Food,
            <br />
            <span className="text-secondary">Every Day.</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-[1.02rem] leading-[1.8] text-foreground/75">
            Every meal served at HDM Heaven&apos;s Dew Montessori is freshly prepared on campus. We believe good nutrition is the foundation of a productive and happy school day.
          </p>
        </div>
        <dl className="border-t border-foreground/15">
          {mealsInfo.map((meal) => (
            <div key={meal.label} className="border-b border-foreground/15 py-6">
              <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="font-display text-[1.45rem] font-bold leading-tight text-foreground">{meal.label}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{meal.time}</span>
              </dt>
              <dd className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{meal.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
