'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { ContactForm } from './contact-form'
import { ContactFormHeading } from './contact-form-heading'

const TRIGGER =
    'group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-secondary px-7 text-[13px] font-bold uppercase tracking-[0.12em] text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'

/**
 * "Send Message" button that opens the contact form: a centred pop-up on laptops and tablets,
 * a panel that slides up from the bottom on phones.
 */
export function ContactFormDialog({ className }: { className?: string }) {
    const isMobile = useIsMobile()
    const [open, setOpen] = useState(false)

    const trigger = (
        <button type="button" className={cn(TRIGGER, className)}>
            Send Message
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
    )

    if (isMobile) {
        return (
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>{trigger}</SheetTrigger>
                <SheetContent side="bottom" className="max-h-[92dvh] overflow-y-auto rounded-t-3xl px-5 pb-8 pt-4">
                    <span aria-hidden="true" className="mx-auto mb-5 block h-1.5 w-12 rounded-full bg-foreground/15" />
                    <ContactFormHeading Title={SheetTitle} Description={SheetDescription} />
                    <ContactForm />
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl p-8 sm:max-w-2xl md:p-10">
                <ContactFormHeading Title={DialogTitle} Description={DialogDescription} />
                <ContactForm />
            </DialogContent>
        </Dialog>
    )
}
