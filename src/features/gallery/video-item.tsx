'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Play } from 'lucide-react'
import { formatDate } from '@/lib/format-date'
import { type GalleryVideo } from './gallery'

const EASE = [0.16, 1, 0.3, 1] as const

/** One video: thumbnail with a play button and duration, then title and date. Opens the lightbox. */
export function VideoItem({ video, index, onOpen }: { video: GalleryVideo; index: number; onOpen: (video: GalleryVideo) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, delay: (index % 8) * 0.05, ease: EASE }}
        >
            <button
                type="button"
                className="group w-full cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                onClick={() => onOpen(video)}
                aria-label={`Play: ${video.title}`}
            >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                    <Image
                        src={video.thumbnail}
                        alt={video.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        loading={index < 4 ? 'eager' : 'lazy'}
                        unoptimized
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/45" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="grid size-14 place-items-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 size-5" aria-hidden="true" />
                        </span>
                    </div>
                    {video.duration && (
                        <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-0.5 text-[11px] font-bold tabular-nums text-white">{video.duration}</span>
                    )}
                </div>
                <div className="pt-3">
                    <p className="mb-1 font-heading text-[1rem] font-semibold leading-tight text-foreground">{video.title}</p>
                    <p className="text-[13px] text-foreground/60">{formatDate(video.createdAt)}</p>
                </div>
            </button>
        </motion.div>
    )
}
