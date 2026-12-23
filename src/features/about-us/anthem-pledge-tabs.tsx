'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { anthemAndPledge } from './about'

const EASE = [0.16, 1, 0.3, 1] as const
const TABS = ['anthem', 'pledge'] as const
type Tab = (typeof TABS)[number]

/**
 * School Anthem | School Pledge tabs. A gold underline slides to the chosen tab and the card swaps.
 * Keyboard: Left/Right (and Home/End) move between tabs, following the WAI-ARIA tabs pattern.
 */
export function AnthemPledgeTabs() {
    const { anthem, pledge } = anthemAndPledge
    const [active, setActive] = useState<Tab>('anthem')
    const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ anthem: null, pledge: null })

    const titles: Record<Tab, string> = { anthem: anthem.title, pledge: pledge.title }

    const onKeyDown = (e: React.KeyboardEvent) => {
        const i = TABS.indexOf(active)
        const next =
            e.key === 'ArrowRight' ? TABS[(i + 1) % TABS.length]
            : e.key === 'ArrowLeft' ? TABS[(i - 1 + TABS.length) % TABS.length]
            : e.key === 'Home' ? TABS[0]
            : e.key === 'End' ? TABS[TABS.length - 1]
            : null
        if (!next) return
        e.preventDefault()
        setActive(next)
        tabRefs.current[next]?.focus()
    }

    return (
        <div className="max-w-3xl">
            <div role="tablist" aria-label="Anthem and Pledge" onKeyDown={onKeyDown} className="mb-8 flex gap-8 border-b border-border">
                {TABS.map((tab) => {
                    const selected = active === tab
                    return (
                        <button
                            key={tab}
                            ref={(el) => { tabRefs.current[tab] = el }}
                            type="button"
                            role="tab"
                            id={`tab-${tab}`}
                            aria-selected={selected}
                            aria-controls={`panel-${tab}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActive(tab)}
                            className={cn(
                                'relative -mb-px py-3 font-heading text-lg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-xl',
                                selected ? 'font-semibold text-foreground' : 'font-medium text-foreground/55 hover:text-foreground/80',
                            )}
                        >
                            {titles[tab]}
                            {selected && (
                                <motion.span
                                    layoutId="anthem-pledge-underline"
                                    aria-hidden="true"
                                    transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                                    className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-secondary"
                                />
                            )}
                        </button>
                    )
                })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={active}
                    id={`panel-${active}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${active}`}
                    tabIndex={0}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="focus-visible:outline-none"
                >
                    {active === 'anthem' ? (
                        <div className="rounded-2xl bg-muted p-8 md:p-10">
                            <p className="mb-8 border-b border-border pb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/60">{anthem.note}</p>
                            <div className="space-y-6">
                                {anthem.verses.map((verse, vi) => (
                                    <div key={vi}>
                                        <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/50">
                                            Verse {vi + 1}{verse.repeat ? ` · ${verse.repeat}×` : ''}
                                        </span>
                                        <p className="text-[0.95rem] leading-[2]">
                                            {verse.lines.map((line, li) => (
                                                <span key={li}>
                                                    {line}
                                                    {li < verse.lines.length - 1 && <br />}
                                                </span>
                                            ))}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-2xl bg-muted p-8 md:p-10">
                            <p className="mb-8 border-b border-border pb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/60">{pledge.note}</p>
                            <ol className="space-y-5">
                                {pledge.lines.map((line, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span aria-hidden="true" className="mt-0.5 shrink-0 select-none font-heading text-[1.3rem] font-semibold leading-none text-foreground/35">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <p className="text-[0.95rem] leading-relaxed text-foreground/85">{line}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
