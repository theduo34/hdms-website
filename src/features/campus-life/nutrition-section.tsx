import { SectionHead } from "@/components/shared/section-head"
import { nutritionFacts } from "./campus-life"

/** Nutrition programme on the banner grey: three short points in columns. */
export function NutritionSection() {
  return (
    <section id="nutrition" aria-labelledby="nutrition-heading" className="bg-muted">
      <div className="site-container page-section">
        <SectionHead id="nutrition-heading" label="Nutrition Programme" title={<>Fuelling <span className="text-secondary">Young Minds.</span></>} />
        <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-3">
          {nutritionFacts.map((fact) => (
            <li key={fact.label} className="border-t border-foreground/15 py-6">
              <h3 className="font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{fact.label}</h3>
              <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{fact.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
