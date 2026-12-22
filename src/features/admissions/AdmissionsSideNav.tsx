'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface Section { id: string; label: string }

/** "On this page" list beside the Admissions content; the section in view is marked with a gold bar. */
export default function AdmissionsSideNav({ sections }: { sections: Section[] }) {
    const [activeId, setActiveId] = useState(sections[0].id)
    const tickingRef = useRef(false)

    useEffect(() => {
        const updateActive = () => {
            const threshold = 160
            let current = sections[0].id
            for (const { id } of sections) {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= threshold) current = id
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
    }, [sections])

    const scrollTo = (id: string) => {
        const el = document.getElementById(id)
        if (!el) return
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' })
    }

    return (
        <aside className="sticky top-24 hidden self-start py-14 md:block">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60">On this page</p>
            <nav aria-label="Page sections">
                <ul className="flex flex-col border-l border-border">
                    {sections.map(({ id, label }) => {
                        const active = activeId === id
                        return (
                            <li key={id}>
                                <button
                                    type="button"
                                    onClick={() => scrollTo(id)}
                                    aria-current={active ? 'location' : undefined}
                                    className={cn(
                                        'relative -ml-px block min-h-11 w-full border-l-2 py-2.5 pl-4 text-left text-[0.95rem] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        active ? 'border-secondary font-semibold text-foreground' : 'border-transparent text-foreground/60 hover:text-foreground',
                                    )}
                                >
                                    {label}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </aside>
    )
}
