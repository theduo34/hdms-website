import { Download } from 'lucide-react'
import { FormDialog } from '@/components/shared/form-dialog'
import { AdmissionsSectionHead } from './admissions-section-head'
import { ApplyForm } from './apply-form'
import { ADM_EMAIL } from './admissions'

const H3 = 'mb-3 font-display text-[1.6rem] font-bold leading-tight text-foreground'
const P = 'text-[0.98rem] leading-[1.75] text-foreground/75'

/** Two ways to apply side by side: online (opens the form) or the PDF form. */
export default function ApplyNow() {
    return (
        <section id="apply-now" aria-labelledby="apply-now-heading">
            <AdmissionsSectionHead
                id="apply-now-heading"
                label="Apply Now"
                title={<>Start Your <span className="text-secondary">Application Today</span></>}
                intro="Choose how you'd like to apply - submit online for the fastest response, or download the PDF form to complete at your own pace."
            />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-border">
                <div className="flex flex-col md:pr-10">
                    <h3 className={H3}>Apply Online</h3>
                    <p className={`${P} mb-8`}>
                        Complete and submit your application directly from this page. Our admissions
                        team will respond within 3 working days.
                    </p>
                    <FormDialog
                        triggerLabel="Apply Online"
                        triggerClassName="mt-auto self-start"
                        label="Apply Now"
                        title={<>Start Your <span className="text-secondary">Application Today</span></>}
                        description="Fill in your child's and your details. Fields marked with a star are required."
                    >
                        <ApplyForm />
                    </FormDialog>
                </div>

                <div className="flex flex-col border-t border-border pt-10 md:border-t-0 md:pl-10 md:pt-0">
                    <h3 className={H3}>Download Form</h3>
                    <p className={`${P} mb-4`}>
                        Prefer to complete the form offline? Download our PDF application form,
                        fill it in, and return it to us in person or by email.
                    </p>
                    <p className={`${P} mb-4`}>
                        Our PDF application form covers all the information we need to process
                        your child&apos;s application. Once completed, you can either bring it to
                        the school in person or email it to{' '}
                        <a href={`mailto:${ADM_EMAIL}`} className="font-semibold text-foreground underline underline-offset-4">{ADM_EMAIL}</a>.
                    </p>
                    <p className={`${P} mb-8`}>
                        Forms are also available to collect from the school&apos;s front office
                        Monday to Friday, 7:30 AM – 3:30 PM.
                    </p>
                    <a
                        href="/api/admissions/form"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex min-h-12 items-center gap-2.5 self-start rounded-full border border-foreground/20 px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50"
                    >
                        <Download className="size-4" aria-hidden="true" />
                        Download Admission Form
                        <span className="sr-only"> (PDF, opens in a new tab)</span>
                    </a>
                    <p className="mt-3 text-[13px] text-foreground/60">PDF format · Approx. 2 pages · English</p>
                </div>
            </div>
        </section>
    )
}
