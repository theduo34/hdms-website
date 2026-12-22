'use client'

import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion } from 'motion/react'
import { cn } from '@/lib/utils'
import type { NewsFilter } from './news'

interface Props {
    active: NewsFilter
    filters: { id: NewsFilter; label: string; count: number }[]
    onChange: (id: NewsFilter) => void
}

/**
 * Sticky category filter. Light while in the page; once it sticks to the top it takes the header's place
 * (data-header-takeover) and turns navy like the header. A gold pill slides to the chosen category.
 */
export function NewsFilterBar({ active, filters, onChange }: Props) {
    const sentinelRef = useRef<HTMLDivElement>(null)
    const [stuck, setStuck] = useState(false)

    // The 1px marker above the bar leaves the screen exactly when the bar sticks
    useEffect(() => {
        const sentinel = sentinelRef.current
        if (!sentinel) return
        const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0))
        observer.observe(sentinel)
        return () => observer.disconnect()
    }, [])

    return (
        <>
            <div ref={sentinelRef} aria-hidden="true" className="h-px" />
            <div
                data-header-takeover
                className={cn(
                    'sticky top-0 z-30 border-b transition-colors duration-300',
                    stuck
                        ? 'border-primary-foreground/10 bg-primary/90 backdrop-blur-md supports-[backdrop-filter]:bg-primary/80'
                        : 'border-transparent bg-background',
                )}
            >
                <div className="site-container">
                    <LayoutGroup id="news-filter">
                        <div role="group" aria-label="Filter posts by category" className="flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {filters.map((f) => {
                                const selected = active === f.id
                                return (
                                    <button
                                        key={f.id}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => onChange(f.id)}
                                        className={cn(
                                            'relative flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                                            selected
                                                ? 'text-secondary-foreground'
                                                : stuck
                                                    ? 'text-primary-foreground/75 hover:text-primary-foreground'
                                                    : 'text-foreground/65 hover:text-foreground',
                                        )}
                                    >
                                        {selected && (
                                            <motion.span
                                                layoutId="news-filter-pill"
                                                aria-hidden="true"
                                                className="absolute inset-0 rounded-full bg-secondary"
                                                transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                                            />
                                        )}
                                        <span className="relative">{f.label}</span>
                                        <span className="relative tabular-nums opacity-70">{f.count}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </LayoutGroup>
                </div>
            </div>
        </>
    )
}
