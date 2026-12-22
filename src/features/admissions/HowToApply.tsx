import { AdmissionsSectionHead } from './admissions-section-head'
import { applicationSteps } from './admissions'

/** The four application steps as a simple numbered timeline. */
export default function HowToApply() {
    return (
        <section id="how-to-apply" aria-labelledby="how-to-apply-heading">
            <AdmissionsSectionHead
                id="how-to-apply-heading"
                label="How to Apply"
                title={<>A Simple <span className="text-secondary">Four-Step Process</span></>}
                intro={<>We&apos;ve made the admissions process as straightforward and stress-free as possible. Here&apos;s everything you need to know to get started.</>}
            />

            <ol className="relative before:absolute before:bottom-6 before:left-[1.375rem] before:top-6 before:w-px before:bg-border">
                {applicationSteps.map((step) => (
                    <li key={step.stepNum} className="relative grid grid-cols-[2.75rem_1fr] gap-5 py-5 md:gap-7">
                        <span className="relative z-10 grid size-11 place-items-center rounded-full border border-border bg-background font-display text-[1.05rem] font-bold tabular-nums text-foreground">
                            {Number(step.stepNum)}
                        </span>
                        <div className="pt-1.5">
                            <h3 className="mb-2 font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">{step.title}</h3>
                            <p className="max-w-[60ch] text-[0.98rem] leading-[1.75] text-foreground/75">{step.desc}</p>
                            <span className="mt-3 inline-block rounded-full bg-muted px-3 py-1 text-[12px] font-medium text-foreground/75">{step.note}</span>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}
