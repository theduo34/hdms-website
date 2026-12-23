'use client'

import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { CTAButton } from '@/components/shared/cta-button'
import { FormInput, FormSelect, FormTextarea } from '@/components/shared/FormField'
import { subjectOptions, contactInfo } from './contact'

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? contactInfo.email.general
const REQUIRED = ['name', 'email', 'subject', 'message'] as const

/** The contact form (fields, validation, sending, thank-you message). Lives inside ContactFormDialog. */
export function ContactForm() {
    const [fields, setFields] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
    const [errors, setErrors] = useState<Record<string, boolean>>({})
    const [submitted, setSubmitted] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(false)

    const set = (key: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFields((prev) => ({ ...prev, [key]: e.target.value }))

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const newErrors: Record<string, boolean> = {}
        REQUIRED.forEach((key) => {
            if (!fields[key].trim()) newErrors[key] = true
        })
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        setIsSubmitting(true)
        setSubmitError(false)
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(fields),
            })
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            setSubmitted(true)
        } catch {
            setSubmitError(true)
        } finally {
            setIsSubmitting(false)
        }
    }

    if (submitted) {
        return (
            <div role="status" className="flex items-start gap-4 rounded-xl bg-muted px-6 py-5 text-[0.95rem] text-foreground">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <span>Thank you for reaching out! A member of our team will get back to you within 1–2 working days.</span>
            </div>
        )
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <FormInput look="rounded" label="Your Name *" type="text" autoComplete="name" placeholder="e.g. Kwame Mensah" error={errors.name} value={fields.name} onChange={set('name')} />
            <FormInput look="rounded" label="Email Address *" type="email" autoComplete="email" placeholder="your@email.com" error={errors.email} value={fields.email} onChange={set('email')} />
            <FormInput look="rounded" label="Phone Number (optional)" type="tel" autoComplete="tel" placeholder="+233 XX XXX XXXX" value={fields.phone} onChange={set('phone')} />
            <FormSelect
                look="rounded"
                label="Subject *"
                error={errors.subject}
                value={fields.subject}
                onValueChange={(v) => setFields((p) => ({ ...p, subject: v }))}
                placeholder="Select a subject"
                options={subjectOptions}
            />
            <div className="col-span-full">
                <FormTextarea look="rounded" label="Your Message *" placeholder="Tell us how we can help…" error={errors.message} value={fields.message} onChange={set('message')} rows={3} className="min-h-[96px]" />
            </div>

            {submitError && (
                <div role="alert" className="col-span-full flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-[0.9rem] text-destructive">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>
                        Something went wrong. Please try again or email us at{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">{CONTACT_EMAIL}</a>.
                    </span>
                </div>
            )}

            <div className="col-span-full pt-1">
                <CTAButton type="submit" variant="secondary" disabled={isSubmitting} className="w-full sm:w-auto">
                    {isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                        </>
                    ) : (
                        'Send Message'
                    )}
                </CTAButton>
            </div>
        </form>
    )
}
