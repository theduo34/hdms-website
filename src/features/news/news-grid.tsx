'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { NewsCard } from './news-card'
import type { Post } from './news'

const EASE = [0.16, 1, 0.3, 1] as const

/** Post grid. Cards fade in one after another and re-flow smoothly when the filter changes. */
export function NewsGrid({ posts }: { posts: Post[] }) {
    const reduce = useReducedMotion()

    if (posts.length === 0) {
        return (
            <p className="rounded-2xl bg-muted px-6 py-12 text-center text-[0.95rem] text-foreground/70">
                No posts in this category yet. Check back soon.
            </p>
        )
    }

    return (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:gap-y-16 lg:grid-cols-3 lg:gap-x-10">
            <AnimatePresence mode="popLayout" initial={false}>
                {posts.map((post, i) => (
                    <motion.li
                        key={post.id}
                        layout={!reduce}
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.5, delay: reduce ? 0 : Math.min(i, 6) * 0.05, ease: EASE }}
                    >
                        <NewsCard post={post} />
                    </motion.li>
                ))}
            </AnimatePresence>
        </ul>
    )
}
