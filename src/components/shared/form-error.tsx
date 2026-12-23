import { AlertCircle } from 'lucide-react'

/** Error line shown when a form could not be sent. */
export function FormError({ children }: { children: React.ReactNode }) {
    return (
        <div role="alert" className="col-span-full flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-[0.9rem] text-destructive">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{children}</span>
        </div>
    )
}
