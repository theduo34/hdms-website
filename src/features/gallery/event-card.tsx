'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Images, Video, ArrowRight } from 'lucide-react'
import { formatDate } from '@/lib/format-date'
import { type GalleryEvent } from './gallery'

const EASE = [0.16, 1, 0.3, 1] as const
const COUNT_PILL = 'flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm'

/** An event album: cover photo with photo/video counts, then date, title and a short description. */
export function EventCard({ event, index }: { event: GalleryEvent; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.55, delay: (index % 6) * 0.07, ease: EASE }}
        >
            <Link
                href={`/gallery/events/${event.id}`}
                className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
            >
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted">
                    <Image
                        src={event.coverImage}
                        alt={event.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        loading={index < 4 ? 'eager' : 'lazy'}
                        unoptimized
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <span className={COUNT_PILL}>
                            <Images className="size-3.5" aria-hidden="true" /> {event.photoCount} photos
                        </span>
                        {event.videoCount > 0 && (
                            <span className={COUNT_PILL}>
                                <Video className="size-3.5" aria-hidden="true" /> {event.videoCount} {event.videoCount === 1 ? 'video' : 'videos'}
                            </span>
                        )}
                    </div>
                </div>

                <div className="pt-4">
                    <p className="mb-2 text-[12px] uppercase tracking-[0.08em] text-foreground/60">
                        <time dateTime={event.eventDate}>{formatDate(event.eventDate)}</time>
                    </p>
                    <h3 className="mb-2 font-display text-[1.35rem] font-bold leading-tight text-foreground underline-offset-4 decoration-secondary decoration-2 group-hover:underline">
                        {event.title}
                    </h3>
                    {event.description && <p className="line-clamp-2 text-[0.95rem] leading-relaxed text-foreground/70">{event.description}</p>}
                    <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/75 group-hover:text-foreground">
                        View Album <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                </div>
            </Link>
        </motion.div>
    )
}
