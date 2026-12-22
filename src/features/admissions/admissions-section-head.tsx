import type { ReactNode } from 'react'
import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'

interface Props {
    id: string
    label: string
    /** Serif title; put accent words in <span className="text-secondary"> */
    title: ReactNode
    intro?: ReactNode
}

/** Label, serif title and intro at the top of every Admissions section. */
export function AdmissionsSectionHead({ id, label, title, intro }: Props) {
    return (
        <AnimateInView yOffset={16} duration={0.7} once className="mb-10 md:mb-12">
            <SectionTag label={label} />
            <h2 id={id} className="section-title">{title}</h2>
            {intro && <p className="mt-5 max-w-[62ch] text-[1.02rem] leading-[1.8] text-foreground/75">{intro}</p>}
        </AnimateInView>
    )
}
