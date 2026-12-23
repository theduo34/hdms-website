'use client'

import { useState, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'

const TRIGGER = {
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
} as const

interface Props {
    /** Text on the button that opens the form */
    triggerLabel: string
    triggerVariant?: keyof typeof TRIGGER
    triggerClassName?: string
    /** Small uppercase label above the title */
    label: string
    /** Serif title of the pop-up (may include a gold <span>) */
    title: ReactNode
    /** Read by screen readers when the pop-up opens */
    description: string
    children: ReactNode
}

/**
 * A button that opens a form: a centred pop-up on laptops and tablets, a panel that slides up
 * from the bottom on phones (like aimsachieversnetwork.com). Used by Contact and Admissions.
 */
export function FormDialog({ triggerLabel, triggerVariant = 'secondary', triggerClassName, label, title, description, children }: Props) {
    const isMobile = useIsMobile()
    const [open, setOpen] = useState(false)

    const trigger = (
        <button
            type="button"
            className={cn(
                'group inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                TRIGGER[triggerVariant],
                triggerClassName,
            )}
        >
            {triggerLabel}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
    )

    const Title = isMobile ? SheetTitle : DialogTitle
    const Description = isMobile ? SheetDescription : DialogDescription
    const heading = (
        <div className="mb-6 pr-10">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">{label}</p>
            <Title className="font-display text-[1.75rem] font-bold leading-tight text-foreground md:text-[2rem]">{title}</Title>
            <Description className="sr-only">{description}</Description>
        </div>
    )

    if (isMobile) {
        return (
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>{trigger}</SheetTrigger>
                <SheetContent side="bottom" className="max-h-[92dvh] overflow-y-auto rounded-t-3xl px-5 pb-8 pt-4">
                    <span aria-hidden="true" className="mx-auto mb-5 block h-1.5 w-12 rounded-full bg-foreground/15" />
                    {heading}
                    {children}
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl p-8 sm:max-w-2xl md:p-10">
                {heading}
                {children}
            </DialogContent>
        </Dialog>
    )
}
