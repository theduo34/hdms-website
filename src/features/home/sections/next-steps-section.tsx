import { AnimateInView } from "@/components/shared/animate-in-view"
import { HDMLetters } from "@/components/shared/hdm-letters"
import { NextStepCard } from "@/features/home/cards/next-step-card"
import { nextSteps } from "@/features/home/next-steps"

export function NextStepSection() {
    return (
        <section id="next-step" aria-labelledby="next-step-heading" className="section relative overflow-hidden bg-background">
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 overflow-hidden opacity-[0.04]">
                <HDMLetters variant="centered" size="2xl" filled={false} strokeColor="var(--color-primary)" animate={false} />
            </div>

            <AnimateInView yOffset={5} duration={0.6} once className="relative z-10 mb-12 text-center">
                <h2 id="next-step-heading" className="section-title">
                    TAKE THE NEXT STEP
                </h2>
            </AnimateInView>

            <ul className="section-inner relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {nextSteps.map((step, i) => (
                    <li key={step.href}>
                        <AnimateInView yOffset={5} duration={0.75} delay={i * 0.15} once className="h-full">
                            <NextStepCard step={step} index={i} />
                        </AnimateInView>
                    </li>
                ))}
            </ul>
        </section>
    )
}
