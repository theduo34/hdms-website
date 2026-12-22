import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { whyMontessori } from "@/features/about-us/about"
import { PrinciplesList } from "./principles-list"

/** Option C: title, a thin strip of numbers, then the principles opening and closing like the home FAQ. */
export function WhyMontessori() {
    return (
        <section id="montessori" aria-labelledby="montessori-heading" className="page-section">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="section-head">
                <SectionTag label="Why Montessori" />
                <h2 id="montessori-heading" className="section-title">
                    An Education Built<br />Around <span className="text-secondary">the Child.</span>
                </h2>
            </AnimateInView>

            {/* Numbers standing on their own: four across from tablet, two by two on phones */}
            <AnimateInView yOffset={16} duration={0.8} delay={0.1} className="mb-12">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4">
                    {whyMontessori.facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col gap-2 py-6">
                            <dt className="order-2 text-[11px] uppercase tracking-[0.22em] text-foreground/65">{fact.label}</dt>
                            <dd className="order-1 font-heading font-semibold leading-none tracking-tight text-foreground" style={{ fontSize: "clamp(1.9rem,3.6vw,2.75rem)" }}>
                                {fact.num}
                            </dd>
                        </div>
                    ))}
                </dl>
            </AnimateInView>

            <AnimateInView yOffset={15} duration={0.8} delay={0.15}>
                <SectionTag label="Montessori Principles" as="h3" />
                <PrinciplesList items={whyMontessori.principles} />
            </AnimateInView>
        </section>
    )
}
