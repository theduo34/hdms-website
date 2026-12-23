'use client'

import { useState, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { ResponsiveDialog } from '@/components/shared/responsive-dialog'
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
 * A button that opens a form in the shared pop-up (`ResponsiveDialog`: dialog on laptops, bottom
 * sheet on phones). Used by Contact and Admissions.
 */
export function FormDialog({ triggerLabel, triggerVariant = 'secondary', triggerClassName, label, title, description, children }: Props) {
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

    return (
        <ResponsiveDialog
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
            label={label}
            title={title}
            description={description}
            size="lg"
        >
            {children}
        </ResponsiveDialog>
    )
}
