import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { philosophy } from "@/features/about-us/about"

/** Label, title and first paragraph, then the four beliefs as white cards with a large faint number that lift on hover. */
export function OurPhilosophy() {
    return (
        <section id="philosophy" aria-labelledby="philosophy-heading" className="page-section">

            <AnimateInView yOffset={20} duration={0.9} delay={0.08} className="section-head">
                <SectionTag label={philosophy.tag} />
                <h2 id="philosophy-heading" className="section-title mb-6">
                    We Believe in the<br /><span className="text-secondary">Whole Child.</span>
                </h2>
                <p className="max-w-3xl text-[1.03rem] leading-[1.85] text-foreground/80">{philosophy.paragraphs[0]}</p>
            </AnimateInView>

            <AnimateInView yOffset={16} duration={0.85} delay={0.12}>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {philosophy.beliefs.map((belief, i) => (
                        <li
                            key={belief.title}
                            className="relative flex min-h-44 flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,22,87,0.08)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8"
                        >
                            <span aria-hidden="true" className="pointer-events-none absolute right-5 top-2 select-none font-heading text-[5rem] font-bold leading-none text-foreground/6">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="relative font-heading text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">{belief.title}</h3>
                            <p className="relative mt-3 text-[0.95rem] leading-relaxed text-foreground/75">{belief.desc}</p>
                        </li>
                    ))}
                </ul>
            </AnimateInView>
        </section>
    )
}
