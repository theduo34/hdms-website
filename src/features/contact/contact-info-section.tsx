import { ArrowUpRight } from 'lucide-react'
import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { ContactDetailRow } from './contact-detail-row'
import { contactInfo, telHref } from './contact'

const BIG_LINK = 'w-fit break-words font-display font-bold leading-tight text-foreground underline-offset-[6px] decoration-secondary decoration-2 hover:underline'

/**
 * How to reach the school, set like a printed prospectus: the details as plain text in two columns,
 * thin lines between them. No boxes, no icon tiles.
 */
export function ContactInfoSection() {
    const { address, phone, email, hours } = contactInfo
    const phones = [...new Set([phone.primary, phone.secondary])].filter(Boolean)

    return (
        <section aria-labelledby="contact-info-heading" className="page-section bg-background">
            <div className="site-container">
                <AnimateInView yOffset={16} duration={0.7} once className="section-head">
                    <SectionTag label="How to Reach Us" />
                    <h2 id="contact-info-heading" className="section-title">
                        We&apos;re always <span className="text-secondary">available.</span>
                    </h2>
                </AnimateInView>

                <AnimateInView yOffset={20} duration={0.9} once>
                        <dl className="grid grid-cols-1 gap-x-16 border-b border-border md:grid-cols-2">
                            <ContactDetailRow label="Call Us">
                                {phones.map((p) => (
                                    <a key={p} href={telHref(p)} className={`${BIG_LINK} text-[clamp(1.5rem,2.6vw,2rem)]`}>{p}</a>
                                ))}
                            </ContactDetailRow>

                            <ContactDetailRow label="Email Us">
                                <a href={`mailto:${email.general}`} className={`${BIG_LINK} text-[clamp(1.25rem,2.2vw,1.6rem)]`}>
                                    {email.general}
                                </a>
                            </ContactDetailRow>

                            <ContactDetailRow label="Our Location">
                                <p className="text-[1.05rem] font-semibold text-foreground">{address.street}</p>
                                <p className="text-[1rem] text-foreground/70">{address.city}, {address.region}</p>
                                <p className="text-[1rem] text-foreground/70">{address.country}</p>
                                <a
                                    href={address.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group mt-3 inline-flex min-h-11 w-fit items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-foreground underline-offset-4 hover:underline"
                                >
                                    Get Directions
                                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </ContactDetailRow>

                            <ContactDetailRow label="Office Hours">
                                <p className="text-[1.05rem] font-semibold text-foreground">{hours.weekdays}</p>
                                <p className="text-[1rem] tabular-nums text-foreground/70">{hours.time}</p>
                                <p className="text-[0.95rem] text-foreground/60">{hours.note}</p>
                            </ContactDetailRow>
                        </dl>
                </AnimateInView>
            </div>
        </section>
    )
}
