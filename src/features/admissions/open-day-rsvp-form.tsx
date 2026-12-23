'use client'

import { Loader2 } from 'lucide-react'
import { CTAButton } from '@/components/shared/cta-button'
import { FormInput, FormSelect } from '@/components/shared/FormField'
import { FormError } from '@/components/shared/form-error'
import { FormSuccess } from '@/components/shared/form-success'
import { sendContactMessage, useSimpleForm } from '@/hooks/use-simple-form'
import { ADM_EMAIL } from './admissions'

const INITIAL = { name: '', phone: '', email: '', children: '' }

/** Open Day booking. Sent to the school's contact inbox (before, it only pretended to send). */
export function OpenDayRsvpForm({ dateLabel }: { dateLabel: string }) {
    const { status, bind, setValue, fields, submit } = useSimpleForm(INITIAL, ['name', 'phone', 'email'], (f) =>
        sendContactMessage({
            name: f.name,
            email: f.email,
            phone: f.phone,
            subject: 'Open Day RSVP',
            message: `Open Day booking for ${dateLabel}.\nChildren attending: ${f.children || 'Not stated'}.`,
        }),
    )

    if (status === 'sent') return <FormSuccess>You&apos;re on the list! We&apos;ll send a confirmation to your email shortly.</FormSuccess>

    return (
        <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <FormInput look="rounded" label="Parent / Guardian Name *" type="text" autoComplete="name" placeholder="Full name" {...bind('name')} />
            <FormInput look="rounded" label="Phone Number *" type="tel" autoComplete="tel" placeholder="+233 XX XXX XXXX" {...bind('phone')} />
            <FormInput look="rounded" label="Email Address *" type="email" autoComplete="email" placeholder="your@email.com" {...bind('email')} />
            <FormSelect
                look="rounded"
                label="Number of Children Attending"
                value={fields.children}
                onValueChange={(v) => setValue('children', v)}
                placeholder="Select"
                options={['1 child', '2 children', '3 or more children']}
            />
            {status === 'error' && (
                <FormError>
                    Something went wrong. Please try again or email us at{' '}
                    <a href={`mailto:${ADM_EMAIL}`} className="font-semibold underline">{ADM_EMAIL}</a>.
                </FormError>
            )}
            <div className="col-span-full pt-1">
                <CTAButton type="submit" variant="secondary" disabled={status === 'sending'} className="w-full sm:w-auto">
                    {status === 'sending' ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Reserving…</> : 'Reserve My Place'}
                </CTAButton>
            </div>
        </form>
    )
}
