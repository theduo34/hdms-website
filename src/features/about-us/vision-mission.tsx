import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { visionMission } from "@/features/about-us/about"
import { NumberedList } from "./numbered-list"

export function VisionMission() {
    const [vision, mission] = visionMission.cards

    return (
        <section id="vision" aria-labelledby="vision-heading" className="page-section">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="section-head">
                <SectionTag label="Vision & Mission" />
                <h2 id="vision-heading" className="section-title">
                    Guided by <span className="text-secondary">Purpose</span> &amp; Principle.
                </h2>
            </AnimateInView>

            <AnimateInView yOffset={20} duration={0.9} delay={0.12} className="mb-16 grid grid-cols-1 gap-4 md:mb-20 md:grid-cols-2">
                {/* Vision: navy card */}
                <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-8">
                    <div aria-hidden="true" className="pointer-events-none absolute -bottom-4 -right-4 select-none font-heading font-bold leading-none text-white opacity-[0.06]" style={{ fontSize: '12rem' }}>V</div>
                    <div className="relative z-10">
                        <div className="mb-6 flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-secondary">{vision.title}</span>
                            <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full border border-secondary/40 text-xs text-secondary">✦</span>
                        </div>
                        <h3 className="mb-4 font-heading font-semibold leading-[1.1] tracking-tight text-secondary" style={{ fontSize: 'clamp(1.6rem,3.2vw,2.25rem)' }}>
                            Leading Montessori<br />excellence in Ghana.
                        </h3>
                    </div>
                    <p className="relative z-10 text-[0.95rem] leading-[1.8] text-primary-foreground/85">{vision.body}</p>
                </div>

                {/* Mission: gold card */}
                <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl bg-secondary p-8">
                    <div aria-hidden="true" className="pointer-events-none absolute -bottom-4 -right-4 select-none font-heading font-bold leading-none text-foreground opacity-[0.07]" style={{ fontSize: '12rem' }}>M</div>
                    <div className="relative z-10">
                        <div className="mb-6 flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-secondary-foreground/75">{mission.title}</span>
                            <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full border border-secondary-foreground/30 text-xs text-secondary-foreground">✦</span>
                        </div>
                        <h3 className="mb-4 font-heading font-semibold leading-[1.1] tracking-tight text-secondary-foreground" style={{ fontSize: 'clamp(1.6rem,3.2vw,2.25rem)' }}>
                            Every child seen,<br />valued, and empowered.
                        </h3>
                    </div>
                    <p className="relative z-10 text-[0.95rem] leading-[1.8] text-secondary-foreground/85">{mission.body}</p>
                </div>
            </AnimateInView>

            <AnimateInView yOffset={15} duration={0.8} delay={0.2}>
                <SectionTag label={visionMission.valuesLabel} as="h3" />
                <NumberedList items={visionMission.values} />
            </AnimateInView>
        </section>
    )
}
