import { MessageCircle } from 'lucide-react'
import { FormDialog } from '@/components/shared/form-dialog'
import { AdmissionsSectionHead } from './admissions-section-head'
import { AdmissionsMessageForm } from './admissions-message-form'
import { admissionsContact } from './admissions'

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '233244974052'
const HDM_LAT = process.env.NEXT_PUBLIC_HDM_LAT ?? '6.094'
const HDM_LNG = process.env.NEXT_PUBLIC_HDM_LNG ?? '-0.259'
const MAP_SRC = `https://maps.google.com/maps?q=${HDM_LAT},${HDM_LNG}&t=k&z=17&ie=UTF8&output=embed`

/** Admissions contact details as plain text beside the map, then a button that opens the message form. */
export function ContactAdmissions() {
    return (
        <section id="contact" aria-labelledby="contact-adm-heading">
            <AdmissionsSectionHead
                id="contact-adm-heading"
                label="Contact Admissions"
                title={<>We&apos;re Here to <span className="text-secondary">Help</span></>}
                intro={<>Our admissions team is available Monday to Friday, 7:30 AM – 3:30 PM. We&apos;d love to hear from you and answer any questions about joining our community.</>}
            />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
                <div>
                    <dl className="divide-y divide-border border-y border-border">
                        {admissionsContact.map((item) => (
                            <div key={item.label} className="grid gap-1.5 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                                <dt className="pt-0.5 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{item.label}</dt>
                                <dd className="flex flex-col gap-0.5 text-[1rem] leading-[1.7] text-foreground/85">
                                    {item.lines.map((line) =>
                                        'href' in line ? (
                                            <a key={line.text} href={line.href} className="w-fit break-words font-semibold text-foreground underline-offset-4 decoration-secondary decoration-2 hover:underline">
                                                {line.text}
                                            </a>
                                        ) : (
                                            <span key={line.text}>{line.text}</span>
                                        ),
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <a
                        href={`https://wa.me/${WHATSAPP}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-[#06281a] transition-colors hover:bg-[#1ebe5a]"
                    >
                        <MessageCircle className="size-4" aria-hidden="true" />
                        Chat on WhatsApp
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </div>

                <figure>
                    <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-muted">
                        <iframe
                            src={MAP_SRC}
                            className="absolute inset-0 size-full border-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Map: HDM Heaven's Dew Montessori - Koforidua, Ghana"
                        />
                    </div>
                    <figcaption className="mt-3 text-[13px] text-foreground/60">HDM Heaven&apos;s Dew Montessori · Koforidua, Eastern Region</figcaption>
                </figure>
            </div>

            <div className="mt-14 border-t border-border pt-12">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">Send Us a Message</p>
                <h3 className="mb-3 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold leading-tight text-foreground">
                    Have a question? <span className="text-secondary">Drop us a note.</span>
                </h3>
                <p className="mb-7 max-w-[62ch] text-[0.98rem] leading-[1.75] text-foreground/75">
                    Use the form below to get in touch with our admissions team and we&apos;ll
                    respond within one working day.
                </p>
                <FormDialog
                    triggerLabel="Send Message"
                    label="Send Us a Message"
                    title={<>Have a question? <span className="text-secondary">Drop us a note.</span></>}
                    description="Write to the admissions team; we respond within one working day."
                >
                    <AdmissionsMessageForm />
                </FormDialog>
            </div>
        </section>
    )
}
