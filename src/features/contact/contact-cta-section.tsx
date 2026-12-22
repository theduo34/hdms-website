import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { ContactNextStepRow } from './contact-next-step-row'
import { quickLinks } from './contact'

export function ContactCtaSection() {
    return (
        <section aria-labelledby="contact-links-heading" className="page-section bg-background">
            <div className="site-container">
                <AnimateInView yOffset={16} duration={0.7} once className="section-head">
                    <SectionTag label="Explore Further" />
                    <h2 id="contact-links-heading" className="section-title">
                        Where would you like<br /><span className="text-secondary">to go next?</span>
                    </h2>
                </AnimateInView>

                <ul className="divide-y divide-border border-y border-border">
                    {quickLinks.map((link, i) => (
                        <li key={link.href}>
                            <AnimateInView yOffset={12} duration={0.6} delay={i * 0.06} once>
                                <ContactNextStepRow {...link} />
                            </AnimateInView>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
