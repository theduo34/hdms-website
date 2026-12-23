'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { type MainCategory } from './gallery'
import { type GalleryCounts } from './gallery-api'

const TAB_DEFS: { id: MainCategory; label: string }[] = [
    { id: 'photos', label: 'Photos' },
    { id: 'videos', label: 'Videos' },
    { id: 'events', label: 'Events' },
]

interface Props {
    activeMain: MainCategory
    onMainChange: (id: MainCategory) => void
    counts: GalleryCounts
}

/** Photos / Videos / Events switch with counts; a gold line slides under the current one. */
export function GalleryTabs({ activeMain, onMainChange, counts }: Props) {
    return (
        <div className="flex items-end overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Gallery sections">
            {TAB_DEFS.map((tab) => {
                const isActive = activeMain === tab.id
                return (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => onMainChange(tab.id)}
                        aria-pressed={isActive}
                        className={cn(
                            'relative flex min-h-12 shrink-0 items-center gap-2 px-5 py-3 transition-colors duration-200 first:pl-0 md:px-7',
                            isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground',
                        )}
                    >
                        {isActive && (
                            <motion.span
                                layoutId="gallery-main-tab"
                                className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-secondary"
                                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                            />
                        )}
                        <span className="relative z-10 text-[13px] font-bold uppercase tracking-[0.12em]">{tab.label}</span>
                        <span className={cn('relative z-10 text-[12px] tabular-nums', isActive ? 'font-bold' : 'font-medium')}>{counts[tab.id]}</span>
                    </button>
                )
            })}
        </div>
    )
}
