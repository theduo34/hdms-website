import Image from 'next/image'
import { story } from './about'
import { AnimateInView } from "@/components/shared/animate-in-view"
import { HDMLetters } from '@/components/shared/hdm-letters'
import { SectionTag } from '@/components/shared/section-tag'

export function OurStory() {
    return (
        <section id="story" aria-labelledby="story-heading" className="section-half relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden opacity-[0.035]">
                <HDMLetters variant="edge-right" size="2xl" filled color="var(--color-primary)" animate={false} />
            </div>

            <AnimateInView yOffset={10} duration={0.8} delay={0.05}>
                <SectionTag label="Our Story" />
            </AnimateInView>

            <AnimateInView xOffset={-20} yOffset={0} duration={0.9} delay={0.1} className="relative z-10 mb-12">
                <h2 id="story-heading" className="section-title">
                    Where It All <span className="text-secondary">Began.</span>
                </h2>
            </AnimateInView>

            <AnimateInView yOffset={20} duration={0.9} delay={0.15} className="relative z-10 grid grid-cols-1 items-start gap-8 md:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                    {story.paragraphs.map((p, i) => (
                        <p key={i} className="text-[1.03rem] leading-[1.85] text-foreground/80">{p}</p>
                    ))}
                    <div className="inline-flex w-full items-center justify-center gap-5 rounded-2xl bg-primary px-6 py-5">
                        <span className="font-heading text-[3.25rem] font-semibold leading-none tracking-tight text-secondary">
                            2017
                        </span>
                        <div className="space-y-1 border-l border-white/20 pl-5">
                            <p className="text-[11px] uppercase tracking-[0.28em] text-primary-foreground/70">Founded</p>
                            <p className="text-[11px] uppercase tracking-[0.28em] text-primary-foreground/70">Koforidua, Ghana</p>
                            <p className="text-[11px] uppercase tracking-[0.28em] text-primary-foreground/70">Eastern Region</p>
                        </div>
                    </div>
                </div>

                <div className="group relative aspect-4/5 overflow-hidden rounded-2xl">
                    <Image
                        src={story.image}
                        alt="Heaven's Dew Montessori campus, Koforidua"
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover transition-transform duration-1200 ease-in-out group-hover:scale-[1.05]"
                        priority
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 py-4">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/80">{story.imageCaption}</p>
                    </div>
                    <div aria-hidden="true" className="absolute right-4 top-4 size-8 rounded-full bg-secondary opacity-90" />
                </div>
            </AnimateInView>
        </section>
    )
}
