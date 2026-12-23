import type { ReactNode } from 'react'

/** One block of the contact list: a small label above the details, a thin line on top. */
export function ContactDetailRow({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="flex flex-col gap-3 border-t border-border py-7 md:py-9">
            <dt className="text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/60">{label}</dt>
            <dd className="flex flex-col gap-1">{children}</dd>
        </div>
    )
}
