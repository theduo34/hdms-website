'use client'

import { Loader2 } from 'lucide-react'
import { CTAButton } from '@/components/shared/cta-button'
import { FormInput, FormTextarea } from '@/components/shared/FormField'
import { FormError } from '@/components/shared/form-error'
import { FormSuccess } from '@/components/shared/form-success'
import { sendContactMessage, useSimpleForm } from '@/hooks/use-simple-form'
import { ADM_EMAIL } from './admissions'

/** Message to the admissions team. Sent to the school's contact inbox (before, it only pretended to send). */
export function AdmissionsMessageForm() {
    const { status, bind, submit } = useSimpleForm({ name: '', email: '', message: '' }, ['name', 'email', 'message'], (f) =>
        sendContactMessage({ ...f, subject: 'Admissions Information' }),
    )

    if (status === 'sent') return <FormSuccess>Message received! We&apos;ll get back to you within one working day.</FormSuccess>

    return (
        <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <FormInput look="rounded" label="Your Name *" type="text" autoComplete="name" placeholder="Full name" {...bind('name')} />
            <FormInput look="rounded" label="Email Address *" type="email" autoComplete="email" placeholder="your@email.com" {...bind('email')} />
            <div className="col-span-full">
                <FormTextarea look="rounded" label="Message *" rows={3} className="min-h-[96px]" placeholder="How can we help you?" {...bind('message')} />
            </div>
            {status === 'error' && (
                <FormError>
                    Something went wrong. Please try again or email us at{' '}
                    <a href={`mailto:${ADM_EMAIL}`} className="font-semibold underline">{ADM_EMAIL}</a>.
                </FormError>
            )}
            <div className="col-span-full pt-1">
                <CTAButton type="submit" variant="secondary" disabled={status === 'sending'} className="w-full sm:w-auto">
                    {status === 'sending' ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…</> : 'Send Message'}
                </CTAButton>
            </div>
        </form>
    )
}
