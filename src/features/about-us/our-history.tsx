import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { history } from "@/features/about-us/about"

export function OurHistory() {
    return (
        <section id="history" aria-labelledby="history-heading" className="section-half">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="mb-14">
                <SectionTag label="Our History" />
                <h2 id="history-heading" className="section-title">
                    A Journey of Growth<br /><span className="text-secondary">&amp; Purpose.</span>
                </h2>
            </AnimateInView>

            <ol className="relative">
                <span aria-hidden="true" className="absolute bottom-0 top-0 hidden w-px bg-border md:block" style={{ left: '5.5rem' }} />

                {history.timeline.map((item, i) => (
                    <li key={item.year}>
                        <AnimateInView yOffset={18} duration={0.75} delay={i * 0.04}>
                            <div className="group relative grid grid-cols-[4rem_1fr] items-start border-b border-border py-9 md:grid-cols-[5.5rem_1fr]">

                                <span aria-hidden="true" className="pointer-events-none absolute right-0 top-4 select-none font-heading font-bold leading-none tracking-tight opacity-[0.04]" style={{ fontSize: 'clamp(4rem,8vw,7rem)' }}>
                                    {item.year}
                                </span>

                                <div className="flex flex-col items-end pr-5 pt-0.5">
                                    <span className="block font-heading font-semibold leading-none tracking-tight text-secondary transition-colors duration-300" style={{ fontSize: 'clamp(1rem,2.2vw,1.35rem)' }}>
                                        {item.year}
                                    </span>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="absolute z-10 hidden size-2.5 rounded-full bg-border transition-all duration-300 group-hover:scale-125 group-hover:bg-secondary md:block"
                                    style={{ left: 'calc(5.5rem - 5px)', top: '2.5rem' }}
                                />

                                <div className="pl-8 md:pl-10">
                                    <h3 className="mb-2 font-heading font-semibold leading-tight tracking-tight text-foreground" style={{ fontSize: 'clamp(1.05rem,2.2vw,1.3rem)' }}>
                                        {item.title}
                                    </h3>
                                    <p className="text-[0.9rem] leading-[1.8] text-foreground/70">{item.desc}</p>
                                </div>

                                <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 origin-top scale-y-0 bg-secondary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                            </div>
                        </AnimateInView>
                    </li>
                ))}
            </ol>
        </section>
    )
}
