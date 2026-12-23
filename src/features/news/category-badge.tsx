import { Bell, CalendarDays, FileText, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PostCategory } from './news'

const ICONS = { news: FileText, announcement: Bell, event: CalendarDays, press: Mic } as const

/** Neutral category pill used on cards and articles. One style for every category; the icon tells them apart. */
export function CategoryBadge({ category, label, className }: { category: PostCategory; label: string; className?: string }) {
    const Icon = ICONS[category]
    return (
        <span className={cn('inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground', className)}>
            <Icon className="size-3 shrink-0" aria-hidden="true" />
            {label}
        </span>
    )
}
