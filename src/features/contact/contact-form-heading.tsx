import type { DialogDescription, DialogTitle } from '@/components/ui/dialog'

interface Props {
    /** DialogTitle on laptops, SheetTitle on phones */
    Title: typeof DialogTitle
    Description: typeof DialogDescription
}

/** Label and serif title at the top of the contact form pop-up. */
export function ContactFormHeading({ Title, Description }: Props) {
    return (
        <div className="mb-6 pr-10">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">Send a Message</p>
            <Title className="font-display text-[1.75rem] font-bold leading-tight text-foreground md:text-[2rem]">
                We&apos;d love to <span className="text-secondary">hear from you.</span>
            </Title>
            <Description className="sr-only">Fill in the form and our team will reply within 1–2 working days.</Description>
        </div>
    )
}
