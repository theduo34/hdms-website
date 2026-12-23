export type EventCategory = 'academic' | 'event' | 'holiday' | 'exam' | 'sports' | 'cultural'
export type ViewMode = 'list' | 'grid'

export interface CalendarEvent {
    id: string
    title: string
    date: string
    endDate?: string
    time?: string
    endTime?: string
    location?: string
    category: EventCategory
    categoryLabel: string
    description?: string
    isAllDay: boolean
    isHighlight?: boolean
}

export interface AcademicTerm {
    id: string
    name: string
    startDate: string
    endDate: string
    isCurrent: boolean
    /** Ended before today (worked out on the server) */
    isPast?: boolean
    isBreak: boolean
}

export interface CalendarFilter {
    id: EventCategory | 'all'
    label: string
}

export const calendarFilters: CalendarFilter[] = [
    { id: 'all',      label: 'All Events' },
    { id: 'academic', label: 'Academic'   },
    { id: 'event',    label: 'Events'     },
    { id: 'exam',     label: 'Exams'      },
    { id: 'holiday',  label: 'Holidays'   },
    { id: 'sports',   label: 'Sports'     },
    { id: 'cultural', label: 'Cultural'   },
]

export interface CategoryStyle {
    badge: string
    dot: string
}

export function getCategoryStyle(cat: EventCategory): CategoryStyle {
    const map: Record<EventCategory, CategoryStyle> = {
        academic: { badge: 'bg-primary/10 text-foreground',                dot: 'bg-primary'     },
        event:    { badge: 'bg-secondary/30 text-secondary-foreground', dot: 'bg-secondary'   },
        holiday:  { badge: 'bg-primary/10 text-foreground',                  dot: 'bg-primary'     },
        exam:     { badge: 'bg-destructive/10 text-destructive',         dot: 'bg-destructive' },
        sports:   { badge: 'bg-accent/15 text-accent-foreground',        dot: 'bg-accent'      },
        cultural: { badge: 'bg-secondary/20 text-secondary-foreground',  dot: 'bg-secondary'   },
    }
    return map[cat]
}