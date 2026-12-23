import { CheckCircle2 } from 'lucide-react'

/** Thank-you box shown after a form is sent. */
export function FormSuccess({ children }: { children: React.ReactNode }) {
    return (
        <div role="status" className="flex items-start gap-4 rounded-2xl bg-muted px-6 py-5 text-[0.95rem] leading-relaxed text-foreground">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <span>{children}</span>
        </div>
    )
}
