import Link from 'next/link'
import { FormDialog } from '@/components/shared/form-dialog'
import { AdmissionsSectionHead } from './admissions-section-head'
import { OpenDayDate } from './open-day-date'
import { OpenDayRsvpForm } from './open-day-rsvp-form'
import { openDay as openDayText } from './admissions'
import type { OpenDayInfo } from './admissions-queries'

const ROW = 'grid gap-1.5 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6'
const DT = 'pt-0.5 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60'
const DD = 'text-[1rem] leading-[1.7] text-foreground/85'

/**
 * Open Day. The date comes from the school calendar (the next event titled "Open Day"), so it is never
 * in the past; when none is scheduled the section says so and points to the contact details instead.
 */
export function OpenDaySection({ openDay }: { openDay: OpenDayInfo | null }) {
    const dateLabel = openDay ? `${openDay.weekday} ${openDay.day} ${openDay.month} ${openDay.year}` : ''

    return (
        <section id="open-day" aria-labelledby="open-day-heading">
            <AdmissionsSectionHead
                id="open-day-heading"
                label="Open Day"
                title={<>Come and <span className="text-secondary">See Us in Action</span></>}
                intro="Our Open Days are the perfect opportunity to experience HDM first-hand - tour the campus, meet our teachers, observe classes, and ask all the questions you have."
            />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-14">
                <div>
                    {openDay ? (
                        <>
                            <OpenDayDate openDay={openDay} />
                            <div className="mt-8 border-t border-border pt-8">
                                <h3 className="mb-2 font-display text-[1.6rem] font-bold leading-tight text-foreground">Reserve Your Place</h3>
                                <p className="mb-6 text-[0.98rem] leading-[1.75] text-foreground/75">
                                    Spaces are limited - RSVP below to secure your family&apos;s spot and receive
                                    a confirmation with directions and schedule.
                                </p>
                                <FormDialog
                                    triggerLabel="Reserve My Place"
                                    label="Open Day"
                                    title={<>Reserve <span className="text-secondary">Your Place</span></>}
                                    description={`Book your family's place at the Open Day on ${dateLabel}.`}
                                >
                                    <OpenDayRsvpForm dateLabel={dateLabel} />
                                </FormDialog>
                            </div>
                        </>
                    ) : (
                        <>
                            <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-foreground/60">Next Open Day</p>
                            <p className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight text-foreground">
                                Date to be <span className="text-secondary">announced</span>
                            </p>
                            <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-[1.75] text-foreground/75">
                                We&apos;ll post the next Open Day here as soon as it&apos;s set. Until then, you&apos;re welcome to
                                arrange a visit on any school day.
                            </p>
                            <Link
                                href="#contact"
                                className="mt-6 inline-flex min-h-12 items-center rounded-full border border-foreground/20 px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground/50"
                            >
                                Contact Admissions
                            </Link>
                        </>
                    )}
                </div>

                <dl className="divide-y divide-border border-y border-border">
                    {openDay && (
                        <div className={ROW}>
                            <dt className={DT}>Date</dt>
                            <dd className={DD}>{dateLabel}</dd>
                        </div>
                    )}
                    {openDay?.time && (
                        <div className={ROW}>
                            <dt className={DT}>Time</dt>
                            <dd className={DD}>{openDay.time}</dd>
                        </div>
                    )}
                    <div className={ROW}>
                        <dt className={DT}>Location</dt>
                        <dd className={DD}>{openDay?.location ? `${openDay.location}, ${openDayText.defaultLocation}` : openDayText.defaultLocation}</dd>
                    </div>
                    {openDayText.details.map((detail) => (
                        <div key={detail.label} className={ROW}>
                            <dt className={DT}>{detail.label}</dt>
                            <dd className={DD}>{detail.text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
