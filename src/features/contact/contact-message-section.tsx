import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { ContactExpectations } from './contact-expectations'
import { ContactFormDialog } from './contact-form-dialog'

/** Invitation to write to the school: the title and a "Send Message" button (opens the form), with "What to expect" beside it. */
export function ContactMessageSection() {
    return (
        <section aria-labelledby="contact-form-heading" className="page-section bg-muted">
            <div className="site-container grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                <AnimateInView yOffset={20} duration={0.8} once>
                    <SectionTag label="Send a Message" />
                    <h2 id="contact-form-heading" className="section-title mb-8">
                        We&apos;d love to <span className="text-secondary">hear from you.</span>
                    </h2>
                    <ContactFormDialog />
                </AnimateInView>
                <AnimateInView yOffset={20} duration={0.8} delay={0.1} once>
                    <ContactExpectations />
                </AnimateInView>
            </div>
        </section>
    )
}
