import { AdmissionsSectionHead } from './admissions-section-head'
import { AdmissionsFaqList } from './admissions-faq-list'

export function FAQsSection() {
    return (
        <section id="faqs" aria-labelledby="faqs-heading">
            <AdmissionsSectionHead
                id="faqs-heading"
                label="Frequently Asked Questions"
                title={<>Your Questions <span className="text-secondary">Answered</span></>}
                intro={<>Can&apos;t find what you&apos;re looking for? Contact our admissions team directly and we&apos;ll be happy to help.</>}
            />
            <AdmissionsFaqList />
        </section>
    )
}
