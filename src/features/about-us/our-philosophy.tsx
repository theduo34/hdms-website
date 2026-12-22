import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { philosophy } from "@/features/about-us/about"

/** Option C with neutral cards: label, title and first paragraph, then the four beliefs as grey cards with a short gold line. */
export function OurPhilosophy() {
    return (
        <section id="philosophy" aria-labelledby="philosophy-heading" className="section-half">

            <AnimateInView yOffset={20} duration={0.9} delay={0.08} className="mb-10">
                <SectionTag label={philosophy.tag} />
                <h2 id="philosophy-heading" className="section-title mb-6">
                    We Believe in the<br /><span className="text-secondary">Whole Child.</span>
                </h2>
                <p className="max-w-3xl text-[1.03rem] leading-[1.85] text-foreground/80">{philosophy.paragraphs[0]}</p>
            </AnimateInView>

            <AnimateInView yOffset={16} duration={0.85} delay={0.12}>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {philosophy.beliefs.map((belief) => (
                        <li key={belief.title} className="flex min-h-44 flex-col rounded-2xl bg-muted p-7 md:p-8">
                            <span aria-hidden="true" className="mb-5 block h-[3px] w-8 rounded-full bg-secondary" />
                            <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">{belief.title}</h3>
                            <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/75">{belief.desc}</p>
                        </li>
                    ))}
                </ul>
            </AnimateInView>
        </section>
    )
}
