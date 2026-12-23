import { story } from './about'
import { AnimateInView } from "@/components/shared/animate-in-view"
import { HDMLetters } from '@/components/shared/hdm-letters'
import { SectionTag } from '@/components/shared/section-tag'
import { StoryPhoto } from './story-photo'

const FOUNDED = ['Founded 2017', 'Koforidua', 'Eastern Region, Ghana']

/** Our Story: a larger opening paragraph, paragraphs arriving one by one, and a photo that uncovers and drifts. */
export function OurStory() {
    const [lead, ...rest] = story.paragraphs

    return (
        <section id="story" aria-labelledby="story-heading" className="page-section relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden opacity-[0.035]">
                <HDMLetters variant="edge-right" size="2xl" filled color="var(--color-primary)" animate={false} />
            </div>

            <AnimateInView yOffset={24} duration={0.9} delay={0.05} once className="section-head relative z-10">
                <SectionTag label="Our Story" />
                <h2 id="story-heading" className="section-title">
                    Where It All <span className="text-secondary">Began.</span>
                </h2>
            </AnimateInView>

            <div className="relative z-10 grid grid-cols-1 items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
                <div className="flex flex-col gap-6">
                    <AnimateInView yOffset={20} duration={0.9} delay={0.1} once>
                        <p className="text-[1.2rem] font-normal italic leading-[1.65] text-foreground/85 md:text-[1.3rem]">{lead}</p>
                    </AnimateInView>

                    {rest.map((p, i) => (
                        <AnimateInView key={i} yOffset={20} duration={0.9} delay={0.18 + i * 0.08} once>
                            <p className="text-[1.03rem] leading-[1.85] text-foreground/75">{p}</p>
                        </AnimateInView>
                    ))}

                    <AnimateInView yOffset={16} duration={0.8} delay={0.35} once>
                        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-6 text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/65">
                            {FOUNDED.map((item, i) => (
                                <li key={item} className="flex items-center gap-4">
                                    {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-secondary" />}
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </AnimateInView>
                </div>

                <StoryPhoto src={story.image} alt="HDM Heaven's Dew Montessori campus, Koforidua" caption={story.imageCaption} />
            </div>
        </section>
    )
}
