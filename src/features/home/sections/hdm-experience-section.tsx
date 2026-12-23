"use client"

import { AnimateInView } from "@/components/shared/animate-in-view"
import { HDMLetters } from "@/components/shared/hdm-letters"
import { SectionLabel } from "@/components/shared/section-label"
import { CarouselArrows } from "@/components/shared/carousel-arrows"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { HdmExperienceCard } from "@/features/home/cards/hdm-experience-card"
import { experiences } from "@/features/home"

export function HdmExperienceSection() {
    return (
        <section id="experience" aria-labelledby="experience-heading" className="section relative overflow-hidden bg-background">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.04]">
                <HDMLetters variant="centered" size="full" filled color="var(--color-primary)" animate={false} />
            </div>

            <AnimateInView yOffset={5} duration={0.8} once className="relative z-10 mb-10 text-center md:mb-6">
                <SectionLabel label="THE HDMs EXPERIENCE" textColor="var(--color-foreground)" />
            </AnimateInView>

            <Carousel opts={{ align: "start", loop: true }} aria-label="The HDM experience" className="relative z-10">
                <div className="section-left flex flex-col items-center gap-12 md:flex-row md:items-start">
                    <AnimateInView xOffset={-50} yOffset={0} duration={1} once className="shrink-0 md:w-[24rem] md:pt-4">
                        <h2 id="experience-heading" className="section-title uppercase mb-6 text-center md:text-start">
                            The world is yours
                        </h2>
                        <p className="mx-auto max-w-sm text-center text-[15px] font-medium leading-relaxed text-foreground/80 md:mx-0 md:text-start">
                            Explore some of the traits that make education and art flow more fluidly at Heaven&apos;s Dew Montessori School.
                        </p>
                    </AnimateInView>

                    <div className="w-full min-w-0 flex-1">
                    <CarouselContent className="-ml-4 py-4 md:-ml-8">
                        {experiences.map((exp, i) => (
                            <CarouselItem key={exp.id} className="basis-[75%] pl-4 sm:basis-[45%] md:basis-[282px] md:pl-8">
                                <HdmExperienceCard exp={exp} index={i} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    </div>
                </div>

                <CarouselArrows label="experience" className="mt-8" buttonClassName="bg-primary text-primary-foreground" />
            </Carousel>
        </section>
    )
}
