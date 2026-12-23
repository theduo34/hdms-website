'use client'

import { AnimatePresence } from 'motion/react'
import { EventCard } from './event-card'
import { EventSkeleton } from './event-skeleton'
import { GalleryEmpty } from './gallery-empty'
import { GalleryLoadMore } from './gallery-load-more'
import { type GalleryEvent } from './gallery'

interface Props {
    events: GalleryEvent[]
    loading: boolean
    loadingMore: boolean
    hasMore: boolean
    total: number
    onLoadMore: () => void
}

const GRID = 'grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-10'

export function GalleryEvents({ events, loading, loadingMore, hasMore, total, onLoadMore }: Props) {
    if (loading) {
        return (
            <div className={GRID} aria-busy="true" aria-label="Loading events">
                {Array.from({ length: 6 }).map((_, i) => <EventSkeleton key={i} i={i} />)}
            </div>
        )
    }
    if (events.length === 0) return <GalleryEmpty>No events in this category yet.</GalleryEmpty>

    return (
        <>
            <AnimatePresence mode="popLayout">
                <div className={GRID}>
                    {events.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
                </div>
            </AnimatePresence>
            <GalleryLoadMore shown={events.length} total={total} noun="events" hasMore={hasMore} loadingMore={loadingMore} onLoadMore={onLoadMore} />
        </>
    )
}
