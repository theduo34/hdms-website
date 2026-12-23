'use client'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { useIsMobile } from '@/hooks/use-mobile'
import { CalenderEventDetails } from './calender-event-details'
import type { CalendarEvent } from './calender'

const TITLE = 'pr-10 font-display text-[clamp(1.6rem,4vw,2.2rem)] font-bold leading-tight text-foreground'

/** Event details: a centred pop-up on laptops, a slide-up panel on phones (same as the site's forms). */
export function CalenderEventSheet({ event, onClose }: { event: CalendarEvent | null; onClose: () => void }) {
    const isMobile = useIsMobile()
    const onOpenChange = (open: boolean) => {
        if (!open) onClose()
    }

    if (isMobile) {
        return (
            <Sheet open={!!event} onOpenChange={onOpenChange}>
                <SheetContent side="bottom" className="max-h-[88dvh] gap-0 overflow-y-auto rounded-t-3xl border-0 px-6 pb-10 pt-3">
                    <div aria-hidden="true" className="mx-auto mb-6 h-1 w-10 rounded-full bg-border" />
                    {event && (
                        <>
                            <SheetTitle className={TITLE}>{event.title}</SheetTitle>
                            <SheetDescription className="sr-only">Event details</SheetDescription>
                            <CalenderEventDetails event={event} />
                        </>
                    )}
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <Dialog open={!!event} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[88dvh] overflow-y-auto rounded-3xl p-8 sm:max-w-xl md:p-10">
                {event && (
                    <>
                        <DialogTitle className={TITLE}>{event.title}</DialogTitle>
                        <DialogDescription className="sr-only">Event details</DialogDescription>
                        <CalenderEventDetails event={event} />
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}
