import { AdmissionsSectionHead } from './admissions-section-head'
import { RequirementsChecklist } from './requirements-checklist'
import { ADM_EMAIL, requirementsChild, requirementsParent } from './admissions'

/** Documents to bring: two lists side by side that parents can tick off. */
export default function Requirements() {
    return (
        <section id="requirements" aria-labelledby="requirements-heading">
            <AdmissionsSectionHead
                id="requirements-heading"
                label="Requirements & Documents"
                title={<>What You&apos;ll <span className="text-secondary">Need to Provide</span></>}
                intro="Please ensure all documents are submitted in their original or certified copy form. Incomplete applications may delay processing."
            />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
                <div>
                    <h3 className="mb-3 font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">For the Child</h3>
                    <RequirementsChecklist items={requirementsChild} />
                </div>
                <div>
                    <h3 className="mb-3 font-heading text-[1.2rem] font-semibold tracking-tight text-foreground">For the Parent / Guardian</h3>
                    <RequirementsChecklist items={requirementsParent} />
                </div>
            </div>

            <p className="mt-8 max-w-[62ch] border-l-2 border-secondary pl-4 text-[0.95rem] leading-[1.7] text-foreground/75">
                All documents should be submitted in person or emailed to{' '}
                <a href={`mailto:${ADM_EMAIL}`} className="font-semibold text-foreground underline underline-offset-4">{ADM_EMAIL}</a>. Originals will be verified and
                returned on the day of your school visit.
            </p>
        </section>
    )
}
