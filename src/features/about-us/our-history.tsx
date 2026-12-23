import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { history } from "@/features/about-us/about"

export function OurHistory() {
    return (
        <section id="history" aria-labelledby="history-heading" className="page-section">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="section-head">
                <SectionTag label="Our History" />
                <h2 id="history-heading" className="section-title">
                    Growing Since <span className="text-secondary">2017.</span>
                </h2>
            </AnimateInView>

            <ol className="relative">
                <span aria-hidden="true" className="absolute bottom-0 top-0 hidden w-px bg-border md:block" style={{ left: '5.5rem' }} />

                {history.timeline.map((item, i) => (
                    <li key={item.year}>
                        <AnimateInView yOffset={18} duration={0.75} delay={i * 0.04}>
                            <div className="group relative grid grid-cols-[4rem_1fr] items-start border-b border-border py-7 md:grid-cols-[5.5rem_1fr]">

                                <div className="flex flex-col items-end pr-5 pt-0.5">
                                    <span className="block font-heading font-semibold leading-none tracking-tight text-secondary transition-colors duration-300" style={{ fontSize: 'clamp(1rem,2.2vw,1.35rem)' }}>
                                        {item.year}
                                    </span>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="absolute z-10 hidden size-2.5 rounded-full bg-border transition-all duration-300 group-hover:scale-125 group-hover:bg-secondary md:block"
                                    style={{ left: 'calc(5.5rem - 5px)', top: '2rem' }}
                                />

                                <div className="pl-8 md:pl-10">
                                    <h3 className="mb-2 font-heading font-semibold leading-tight tracking-tight text-foreground" style={{ fontSize: 'clamp(1.05rem,2.2vw,1.3rem)' }}>
                                        {item.title}
                                    </h3>
                                    <p className="max-w-2xl text-[0.95rem] leading-[1.8] text-foreground/75">{item.desc}</p>
                                </div>

                            </div>
                        </AnimateInView>
                    </li>
                ))}
            </ol>
        </section>
    )
}
