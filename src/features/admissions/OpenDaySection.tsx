import { FormDialog } from '@/components/shared/form-dialog'
import { AdmissionsSectionHead } from './admissions-section-head'
import { OpenDayRsvpForm } from './open-day-rsvp-form'
import { openDay } from './admissions'

/** Open Day: the date and details as plain text, and a button that opens the booking form. */
export function OpenDaySection() {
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
                    <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-foreground/60">{openDay.month} {openDay.year}</p>
                    <p className="font-display text-[clamp(4.5rem,9vw,6.5rem)] font-bold leading-none text-foreground">{openDay.day}</p>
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
                            description={`Book your family's place at the Open Day on ${openDay.day} ${openDay.month} ${openDay.year}.`}
                        >
                            <OpenDayRsvpForm />
                        </FormDialog>
                    </div>
                </div>

                <dl className="divide-y divide-border border-y border-border">
                    {openDay.details.map((detail) => (
                        <div key={detail.label} className="grid gap-1.5 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                            <dt className="pt-0.5 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/60">{detail.label}</dt>
                            <dd className="text-[1rem] leading-[1.7] text-foreground/85">{detail.text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
