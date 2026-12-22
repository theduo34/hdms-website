'use client'

import { useState } from 'react'
import { ExpandItem } from '@/components/shared/expand-item'
import { faqs } from './admissions'

/** Admissions questions, one answer open at a time (the first starts open). Same rows as the home FAQ. */
export function AdmissionsFaqList() {
    const [open, setOpen] = useState(0)
    return (
        <div className="border-t border-border">
            {faqs.map((faq, i) => (
                <ExpandItem key={faq.question} id={`adm-faq-${i}`} question={faq.question} answer={faq.answer} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
        </div>
    )
}
