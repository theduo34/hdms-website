import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { AnthemPledgeTabs } from './anthem-pledge-tabs'

export function AnthemPledge() {
    return (
        <section id="anthem" aria-labelledby="anthem-heading" className="page-section">
            <AnimateInView yOffset={20} duration={0.7} className="section-head">
                <SectionTag label="Anthem & Pledge" />
                <h2 id="anthem-heading" className="section-title">
                    Words We Live By.
                </h2>
            </AnimateInView>

            <AnimateInView yOffset={16} delay={0.1} duration={0.7}>
                <AnthemPledgeTabs />
            </AnimateInView>
        </section>
    )
}
