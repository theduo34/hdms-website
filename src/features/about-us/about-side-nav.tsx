'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { sideNavSections } from './about'

/** Sticky "On this page" list (laptop and up). Highlights the section in view and scrolls to a section on click. */
export function AboutSideNav() {
    const [activeId, setActiveId] = useState(sideNavSections[0].id)
    const tickingRef = useRef(false)

    useEffect(() => {
        const updateActive = () => {
            const threshold = 160
            let current = sideNavSections[0].id

            for (const { id } of sideNavSections) {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= threshold) {
                    current = id
                }
            }

            setActiveId(current)
            tickingRef.current = false
        }

        const onScroll = () => {
            if (!tickingRef.current) {
                tickingRef.current = true
                requestAnimationFrame(updateActive)
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        updateActive()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollTo = (id: string) => {
        const el = document.getElementById(id)
        if (!el) return
        // Leave room for the fixed header (72px) plus breathing space
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' })
    }

    return (
        <aside className="sticky top-24 hidden self-start py-10 lg:block">
            <div className="mb-5 flex items-center gap-3">
                <span aria-hidden="true" className="block h-px w-6 shrink-0 bg-secondary" />
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">On this page</p>
            </div>
            <nav className="flex flex-col font-heading" aria-label="Page sections">
                {sideNavSections.map(({ id, label }, i) => {
                    const active = activeId === id
                    return (
                        <button
                            key={id}
                            type="button"
                            onClick={() => scrollTo(id)}
                            aria-current={active ? 'location' : undefined}
                            className={cn(
                                'group relative flex w-full items-center gap-3 rounded-sm py-2.5 pl-4 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                active ? 'font-semibold text-foreground' : 'text-foreground/55 hover:text-foreground/85',
                            )}
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'absolute bottom-0 left-0 top-0 w-0.5 rounded-full bg-secondary transition-opacity duration-300',
                                    active ? 'opacity-100' : 'opacity-0',
                                )}
                            />
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'shrink-0 text-[11px] tabular-nums transition-colors duration-300',
                                    active ? 'text-secondary' : 'text-foreground/35 group-hover:text-foreground/55',
                                )}
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm">{label}</span>
                        </button>
                    )
                })}
            </nav>
        </aside>
    )
}
