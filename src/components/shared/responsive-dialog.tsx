'use client'

import type { ReactNode } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'

const SIZE = {
    sm: 'sm:max-w-md',
    md: 'sm:max-w-xl',
    lg: 'sm:max-w-2xl',
} as const

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    /** Button that opens the pop-up. Leave out when the page opens it itself. */
    trigger?: ReactNode
    /** Small uppercase label above the title */
    label?: string
    title: ReactNode
    description: string
    /** Show the description under the title; otherwise only screen readers get it */
    showDescription?: boolean
    /** Width on laptops */
    size?: keyof typeof SIZE
    children: ReactNode
}

/**
 * The one pop-up shell for the whole project: a centred dialog on laptops and tablets, a bottom
 * sheet on phones that is never taller than 80% of the screen. The title stays put and only the
 * content scrolls. What goes inside is up to each page.
 */
export function ResponsiveDialog({
    open,
    onOpenChange,
    trigger,
    label,
    title,
    description,
    showDescription = false,
    size = 'md',
    children,
}: Props) {
    const isMobile = useIsMobile()

    const Title = isMobile ? SheetTitle : DialogTitle
    const Description = isMobile ? SheetDescription : DialogDescription

    const content = (
        <>
            <div className="shrink-0 px-5 pb-4 pr-14 md:px-10 md:pb-5 md:pr-16">
                {label && <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">{label}</p>}
                <Title className="font-display text-[1.75rem] font-bold leading-tight text-foreground md:text-[2rem]">{title}</Title>
                <Description className={showDescription ? 'mt-2 text-sm text-foreground/70' : 'sr-only'}>{description}</Description>
            </div>
            {/* pt-1 leaves room for the focus glow of the first field */}
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-1 md:px-10 md:pb-10">
                {children}
            </div>
        </>
    )

    if (isMobile) {
        return (
            <Sheet open={open} onOpenChange={onOpenChange}>
                {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
                <SheetContent side="bottom" className="max-h-[80dvh] gap-0 overflow-hidden rounded-t-3xl border-0 pt-4">
                    <span aria-hidden="true" className="mx-auto mb-5 block h-1.5 w-12 shrink-0 rounded-full bg-foreground/15" />
                    {content}
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent className={cn('flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-3xl p-0 pt-8 md:pt-10', SIZE[size])}>
                {content}
            </DialogContent>
        </Dialog>
    )
}
