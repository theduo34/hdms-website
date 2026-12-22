'use client'

import { useState } from 'react'

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

/**
 * Field state, required-field checks and send status for the site's small forms.
 * `send` should throw when the request fails.
 */
export function useSimpleForm<T extends Record<string, string>>(initial: T, required: (keyof T)[], send: (fields: T) => Promise<void>) {
    const [fields, setFields] = useState<T>(initial)
    const [errors, setErrors] = useState<Partial<Record<keyof T, boolean>>>({})
    const [status, setStatus] = useState<FormStatus>('idle')

    const setValue = (key: keyof T, value: string) => setFields((prev) => ({ ...prev, [key]: value }))
    const bind = (key: keyof T) => ({
        value: fields[key],
        error: errors[key],
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(key, e.target.value),
    })

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const missing: Partial<Record<keyof T, boolean>> = {}
        for (const key of required) if (!fields[key].trim()) missing[key] = true
        setErrors(missing)
        if (Object.keys(missing).length > 0) return

        setStatus('sending')
        try {
            await send(fields)
            setStatus('sent')
        } catch {
            setStatus('error')
        }
    }

    return { fields, errors, status, setValue, bind, submit }
}

/** Send a message to the school's contact inbox (POST /api/contact). Throws on failure. */
export async function sendContactMessage(payload: { name: string; email: string; phone?: string; subject: string; message: string }) {
    const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, phone: payload.phone || undefined }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
}
