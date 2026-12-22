'use client'

import { Loader2 } from 'lucide-react'
import { CTAButton } from '@/components/shared/cta-button'
import { FormInput, FormSelect, FormTextarea } from '@/components/shared/FormField'
import { FormError } from '@/components/shared/form-error'
import { FormSuccess } from '@/components/shared/form-success'
import { useSimpleForm } from '@/hooks/use-simple-form'
import { ADM_EMAIL, programmeOptions } from './admissions'

const INITIAL = { childFirstName: '', childLastName: '', dob: '', programme: '', parentName: '', phone: '', email: '', notes: '' }

async function sendApplication(fields: typeof INITIAL) {
    const res = await fetch('/api/admissions/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
}

/** The online application form (inside the Apply Online pop-up). */
export function ApplyForm() {
    const { status, bind, setValue, fields, errors, submit } = useSimpleForm(
        INITIAL,
        ['childFirstName', 'childLastName', 'dob', 'programme', 'parentName', 'phone', 'email'],
        sendApplication,
    )

    if (status === 'sent') {
        return <FormSuccess>Thank you! Your application has been received. Our admissions team will be in touch within 3 working days.</FormSuccess>
    }

    return (
        <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <FormInput look="rounded" label="Child's First Name *" type="text" placeholder="e.g. Abena" {...bind('childFirstName')} />
            <FormInput look="rounded" label="Child's Last Name *" type="text" placeholder="e.g. Mensah" {...bind('childLastName')} />
            <FormInput look="rounded" label="Date of Birth *" type="date" {...bind('dob')} />
            <FormSelect
                look="rounded"
                label="Programme Applying For *"
                error={errors.programme}
                value={fields.programme}
                onValueChange={(v) => setValue('programme', v)}
                placeholder="Select a programme"
                options={programmeOptions}
            />
            <FormInput look="rounded" label="Parent / Guardian Name *" type="text" autoComplete="name" placeholder="Full name" {...bind('parentName')} />
            <FormInput look="rounded" label="Phone Number *" type="tel" autoComplete="tel" placeholder="+233 XX XXX XXXX" {...bind('phone')} />
            <div className="col-span-full">
                <FormInput look="rounded" label="Email Address *" type="email" autoComplete="email" placeholder="your@email.com" {...bind('email')} />
            </div>
            <div className="col-span-full">
                <FormTextarea
                    look="rounded"
                    label="Additional Notes"
                    rows={3}
                    className="min-h-[96px]"
                    placeholder="Any additional information about your child or questions for our admissions team..."
                    {...bind('notes')}
                />
            </div>

            {status === 'error' && (
                <FormError>
                    Something went wrong. Please try again or email us directly at{' '}
                    <a href={`mailto:${ADM_EMAIL}`} className="font-semibold underline">{ADM_EMAIL}</a>.
                </FormError>
            )}

            <div className="col-span-full pt-1">
                <CTAButton type="submit" variant="secondary" disabled={status === 'sending'} className="w-full sm:w-auto">
                    {status === 'sending' ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Submitting…</> : 'Submit Application'}
                </CTAButton>
            </div>
        </form>
    )
}
