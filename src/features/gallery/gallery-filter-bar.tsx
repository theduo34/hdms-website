'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SubCategory } from './gallery'

interface FilterOption {
    id: SubCategory
    label: string
    count?: number
}

interface Props {
    active: SubCategory
    filters: FilterOption[]
    onChange: (id: SubCategory) => void
    isSearchMode: boolean
    onSearchToggle: () => void
    searchTerm: string
    onSearch: (term: string) => void
}

export function GalleryFilterBar({
    active, filters, onChange,
    isSearchMode, onSearchToggle, searchTerm, onSearch,
}: Props) {
    const sentinelRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const [stuck, setStuck] = useState(false)

    useEffect(() => {
        const sentinel = sentinelRef.current
        if (!sentinel) return
        const observer = new IntersectionObserver(
            ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0),
            { threshold: 1 }
        )
        observer.observe(sentinel)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (isSearchMode) inputRef.current?.focus()
    }, [isSearchMode])

    return (
        <>
            <div ref={sentinelRef} className="h-px" aria-hidden />
            <div
                data-header-takeover
                className={cn(
                    'sticky top-0 z-[30] transition-all duration-300',
                    stuck
                        ? 'bg-primary/90 backdrop-blur-md supports-[backdrop-filter]:bg-primary/80 border-b border-primary-foreground/10 shadow-sm py-3'
                        : 'bg-background border-b border-transparent py-4'
                )}
            >
                <div className="site-container">
                    {isSearchMode ? (
                        <div
                            className={cn(
                                'flex items-center gap-3 border rounded-full px-4 py-2 transition-colors duration-200',
                                stuck
                                    ? 'border-primary-foreground/20 bg-primary-foreground/5'
                                    : 'border-border bg-muted/60'
                            )}
                        >
                            <Search
                                className={cn(
                                    'size-4 shrink-0',
                                    stuck ? 'text-primary-foreground/75' : 'text-foreground/65'
                                )}
                                aria-hidden
                            />
                            <input
                                ref={inputRef}
                                type="search"
                                value={searchTerm}
                                onChange={e => onSearch(e.target.value)}
                                placeholder="Search photos, videos, events…"
                                className={cn(
                                    'min-h-9 min-w-0 flex-1 border-none bg-transparent text-[0.95rem] outline-none',
                                    stuck ? 'text-primary-foreground placeholder:text-primary-foreground/55' : 'text-foreground placeholder:text-foreground/50'
                                )}
                                aria-label="Search gallery"
                            />
                            <button
                                type="button"
                                onClick={() => { onSearch(''); onSearchToggle() }}
                                className={cn(
                                    'grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-150',
                                    stuck
                                        ? 'text-primary-foreground/75 hover:text-primary-foreground'
                                        : 'text-foreground/65 hover:text-foreground'
                                )}
                                aria-label="Exit search"
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1">
                            <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex-1 min-w-0">
                                {filters.map((f) => (
                                    <button
                                        key={f.id}
                                        type="button"
                                        onClick={() => onChange(f.id)}
                                        aria-pressed={active === f.id}
                                        className="relative flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[12px] font-bold uppercase tracking-[0.12em]"
                                    >
                                        {active === f.id && (
                                            <motion.span
                                                layoutId="gallery-sub-pill"
                                                className="absolute inset-0 rounded-full bg-secondary"
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        <span
                                            className={cn(
                                                'relative z-10 transition-colors duration-150',
                                                active === f.id
                                                    ? 'text-secondary-foreground'
                                                    : stuck
                                                        ? 'text-primary-foreground/75 hover:text-primary-foreground'
                                                        : 'text-foreground/65 hover:text-foreground'
                                            )}
                                        >
                                            {f.label}
                                        </span>
                                        {f.count !== undefined && (
                                            <span
                                                className={cn(
                                                    'relative z-10 text-[11px] tabular-nums transition-colors duration-150',
                                                    active === f.id
                                                        ? 'text-secondary-foreground/75'
                                                        : stuck
                                                            ? 'text-primary-foreground/60'
                                                            : 'text-foreground/55'
                                                )}
                                            >
                                                {f.count}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={onSearchToggle}
                                className={cn(
                                    'ml-2 grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-150',
                                    stuck
                                        ? 'text-primary-foreground/75 hover:text-primary-foreground'
                                        : 'text-foreground/65 hover:text-foreground'
                                )}
                                aria-label="Search gallery"
                            >
                                <Search className="size-4" aria-hidden="true" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
