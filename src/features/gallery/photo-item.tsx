'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ZoomIn } from 'lucide-react'
import { formatDate } from '@/lib/format-date'
import { type GalleryPhoto } from './gallery'

const EASE = [0.16, 1, 0.3, 1] as const

/** One photo in the masonry grid; opens the lightbox. Title and date slide up on hover. */
export function PhotoItem({ photo, index, onOpen }: { photo: GalleryPhoto; index: number; onOpen: (photo: GalleryPhoto) => void }) {
    return (
        <motion.div
            className="mb-4 w-full break-inside-avoid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, delay: (index % 12) * 0.035, ease: EASE }}
        >
            <button
                type="button"
                className="group relative block max-h-[600px] w-full cursor-pointer overflow-hidden rounded-xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                onClick={() => onOpen(photo)}
                aria-label={`View: ${photo.title}`}
            >
                <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading={index < 6 ? 'eager' : 'lazy'}
                    unoptimized
                    className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                />

                <div className="absolute inset-0 translate-y-full bg-gradient-to-t from-primary/85 via-primary/25 to-transparent transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0" />

                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 text-left opacity-0 transition-all delay-75 duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <p className="font-heading text-[0.95rem] font-semibold leading-tight text-primary-foreground">{photo.title}</p>
                    <p className="mt-1 text-[12px] text-primary-foreground/75">{formatDate(photo.createdAt)}</p>
                </div>

                <span aria-hidden="true" className="absolute right-3 top-3 grid size-9 scale-75 place-items-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition-all delay-100 duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <ZoomIn className="size-4" />
                </span>
            </button>
        </motion.div>
    )
}
