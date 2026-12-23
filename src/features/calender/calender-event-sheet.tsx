'use client'

import { ResponsiveDialog } from '@/components/shared/responsive-dialog'
import { CalenderEventDetails } from './calender-event-details'
import type { CalendarEvent } from './calender'

/** Event details in the site's shared pop-up (dialog on laptops, bottom sheet on phones). */
export function CalenderEventSheet({ event, onClose }: { event: CalendarEvent | null; onClose: () => void }) {
    return (
        <ResponsiveDialog
            open={!!event}
            onOpenChange={(open) => {
                if (!open) onClose()
            }}
            title={event?.title}
            description="Event details"
        >
            {event && <CalenderEventDetails event={event} />}
        </ResponsiveDialog>
    )
}
