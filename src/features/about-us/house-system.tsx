"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { houses } from "@/features/about-us/about"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"

export function HouseSystem() {
    const [active, setActive] = useState(0)
    const house = houses[active]

    // Left/Right arrows move between houses (WAI-ARIA tabs pattern)
    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (active + step + houses.length) % houses.length
        setActive(next)
        document.getElementById(`house-tab-${houses[next].id}`)?.focus()
    }

    return (
        <section id="houses" aria-labelledby="houses-heading" className="page-section">

            <AnimateInView yOffset={10} duration={0.8} delay={0.05} className="section-head">
                <SectionTag label="House System" />
                <h2 id="houses-heading" className="section-title">
                    Four Houses. <span className="text-secondary">One Family.</span>
                </h2>
            </AnimateInView>

            <AnimateInView yOffset={16} duration={0.85} delay={0.15}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4" role="tablist" aria-label="School houses" onKeyDown={onKeyDown}>
                    {houses.map((h, i) => (
                        <motion.button
                            key={h.id}
                            id={`house-tab-${h.id}`}
                            role="tab"
                            tabIndex={active === i ? 0 : -1}
                            aria-selected={active === i}
                            aria-controls={`house-panel-${h.id}`}
                            onClick={() => setActive(i)}
                            whileHover={{ scale: active !== i ? 1.03 : 1 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="relative text-left rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring overflow-hidden"
                            style={{
                                backgroundColor: active === i ? h.bgColor : 'var(--color-muted)',
                            }}
                        >
                            <span className="block text-3xl mb-4 leading-none" role="img" aria-label={`${h.name} symbol`}>
                                {h.spirit}
                            </span>
                            <span
                                className="block text-[10px] tracking-[0.22em] uppercase mb-1 font-medium"
                                style={{ color: active === i ? 'rgba(255,255,255,0.75)' : 'rgba(14,15,18,0.6)' }}
                            >
                                {h.label}
                            </span>
                            <span
                                className="block font-heading text-[0.95rem] font-semibold"
                                style={{ color: active === i ? 'white' : 'var(--color-foreground)' }}
                            >
                                {h.name}
                            </span>
                            {active === i && (
                                <motion.span
                                    layoutId="houseActiveBar"
                                    className="absolute bottom-0 left-0 right-0 h-[3px]"
                                    style={{ backgroundColor: 'rgba(255,255,255,0.45)' }}
                                    aria-hidden
                                />
                            )}
                        </motion.button>
                    ))}
                </div>

                <div id={`house-panel-${house.id}`} role="tabpanel" aria-labelledby={`house-tab-${house.id}`}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={house.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="relative rounded-2xl overflow-hidden px-8 md:px-12 py-12"
                            style={{ backgroundColor: house.bgColor }}
                        >
                            <div
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-[9rem] md:text-[12rem] leading-none opacity-[0.12] select-none pointer-events-none"
                                aria-hidden
                            >
                                {house.spirit}
                            </div>

                            <span className="block w-10 h-[3px] rounded-full mb-8 opacity-50" style={{ backgroundColor: 'white' }} aria-hidden />

                            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_160px] gap-8 md:gap-16 items-start">
                                <div>
                                    <h3
                                        className="font-heading font-semibold leading-none text-white mb-4 tracking-[-0.025em]"
                                        style={{ fontSize: 'clamp(2.25rem,3.6vw,3.25rem)' }}
                                    >
                                        {house.name}
                                    </h3>
                                    <p className="text-[11px] tracking-[0.28em] uppercase mb-7 text-white/70">
                                        {house.values}
                                    </p>
                                    <p className="text-[1rem] leading-[1.85] max-w-xl" style={{ color: 'rgba(255,255,255,0.82)' }}>
                                        {house.desc}
                                    </p>
                                </div>

                                <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:pt-2">
                                    <span className="text-5xl md:text-6xl leading-none select-none" role="img" aria-label={`${house.name} symbol`}>
                                        {house.emoji}
                                    </span>
                                    <div className="flex flex-col md:items-end gap-1">
                                        <span className="text-[10px] tracking-[0.22em] uppercase text-white/65">
                                            Core Value
                                        </span>
                                        <span className="font-heading text-[1.4rem] font-semibold text-white">
                                            {house.coreValue}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </AnimateInView>
        </section>
    )
}