'use client'

import { useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { type GalleryPhoto, type GalleryVideo } from './gallery'
import { formatDate } from '@/lib/format-date'

const EASE = [0.16, 1, 0.3, 1] as const

export type LightboxItem = GalleryPhoto | GalleryVideo

interface Props {
    item: LightboxItem | null
    items: LightboxItem[]
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}

export function GalleryLightbox({ item, items, onClose, onPrev, onNext }: Props) {
    const currentIndex = item ? items.findIndex(p => p.id === item.id) : -1
    const hasPrev = currentIndex > 0
    const hasNext = currentIndex < items.length - 1

    const handleKey = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose()
        if (e.key === 'ArrowLeft' && hasPrev) onPrev()
        if (e.key === 'ArrowRight' && hasNext) onNext()
    }, [onClose, onPrev, onNext, hasPrev, hasNext])

    useEffect(() => {
        if (!item) return
        document.addEventListener('keydown', handleKey)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKey)
            document.body.style.overflow = ''
        }
    }, [item, handleKey])

    // Move focus into the viewer when it opens, and back to where it was when it closes
    const closeRef = useRef<HTMLButtonElement>(null)
    const isOpen = item !== null
    useEffect(() => {
        if (!isOpen) return
        const previous = document.activeElement as HTMLElement | null
        closeRef.current?.focus()
        return () => previous?.focus()
    }, [isOpen])

    const isVideo = item?.type === 'videos'

    return (
        <AnimatePresence>
            {item && (
                <motion.div
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/96"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${isVideo ? 'Video' : 'Photo'}: ${item.title}`}
                >
                    {/* Close */}
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="absolute top-5 right-5 z-10 size-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        aria-label="Close"
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>

                    {/* Counter */}
                    <div className="absolute top-6 left-6 z-10">
                        <span className="text-[12px] tracking-[0.2em] uppercase text-white/70 font-bold tabular-nums">
                            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                        </span>
                    </div>

                    {/* Prev */}
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onPrev() }}
                        disabled={!hasPrev}
                        className="absolute left-4 md:left-6 z-10 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        aria-label="Previous"
                    >
                        <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>

                    {/* Next */}
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onNext() }}
                        disabled={!hasNext}
                        className="absolute right-4 md:right-6 z-10 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        aria-label="Next"
                    >
                        <ChevronRight className="size-5" aria-hidden="true" />
                    </button>

                    {/* Content */}
                    <motion.div
                        key={item.id}
                        className="flex flex-col items-center max-w-[90vw]"
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {isVideo ? (
                            // Video embed
                            <div className="w-[min(90vw,960px)] aspect-video bg-black">
                                <iframe
                                    src={(item as GalleryVideo).videoUrl + '?autoplay=1&rel=0'}
                                    title={item.title}
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        ) : (
                            // Photo
                            <Image
                                src={(item as GalleryPhoto).src}
                                alt={item.alt}
                                width={(item as GalleryPhoto).width}
                                height={(item as GalleryPhoto).height}
                                style={{
                                    maxHeight: 'calc(82vh - 72px)',
                                    width: 'auto',
                                    height: 'auto',
                                    maxWidth: '90vw',
                                    display: 'block',
                                }}
                                priority
                                unoptimized
                                sizes="90vw"
                            />
                        )}

                        {/* Caption */}
                        <div className="w-full flex items-center justify-between gap-4 pt-4 px-1">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 mb-1 text-[12px] text-white/70">
                                    <span className="tracking-[0.2em] uppercase font-bold">
                                        {item.type === 'videos' ? 'Video' : 'Photo'}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                        {formatDate(item.createdAt)}
                                    </span>
                                    {isVideo && (
                                        <>
                                            <span aria-hidden="true">·</span>
                                            <span className="font-bold tabular-nums">
                                                {(item as GalleryVideo).duration}
                                            </span>
                                        </>
                                    )}
                                </div>
                                <p className="font-heading text-[1rem] font-semibold text-white leading-tight">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Dot strip */}
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] max-w-[50vw] px-2">
                        {items.map((p, i) => (
                            <span
                                key={p.id}
                                className={`shrink-0 rounded-full transition-all duration-200 ${
                                    i === currentIndex
                                        ? 'w-4 h-1.5 bg-secondary'
                                        : 'w-1.5 h-1.5 bg-white/25'
                                }`}
                                aria-hidden
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
