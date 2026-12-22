'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Our Story photo: uncovers from the bottom when it scrolls into view, then drifts slowly with the scroll.
 * Both effects are off for visitors who prefer reduced motion.
 */
export function StoryPhoto({ src, alt, caption }: { src: string; alt: string; caption: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

    return (
        <motion.figure
            ref={ref}
            className="relative aspect-4/5 overflow-hidden rounded-2xl bg-muted"
            initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0% round 16px)' }}
            whileInView={reduce ? undefined : { clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.2, ease: EASE }}
        >
            {/* Taller than the frame so the slow drift never shows an edge */}
            <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={reduce ? undefined : { y }}>
                <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" priority />
            </motion.div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 py-4 text-[11px] uppercase tracking-[0.22em] text-white/85">
                {caption}
            </figcaption>
        </motion.figure>
    )
}
