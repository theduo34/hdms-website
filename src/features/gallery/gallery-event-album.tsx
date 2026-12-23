'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Images, Video } from 'lucide-react'
import { formatDate } from '@/lib/format-date'
import { useGalleryEvent } from '@/hooks/gallery/use-gallery-event'
import { SectionTag } from '@/components/shared/section-tag'
import { AlbumSkeleton } from './album-skeleton'
import { AlbumStat } from './album-stat'
import { GalleryEmpty } from './gallery-empty'
import { GalleryLoadMore } from './gallery-load-more'

const BACK_LINK = 'inline-flex min-h-11 items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors duration-200'

export function GalleryEventAlbum({ eventId }: { eventId: string }) {
    const { event, photos, total, hasMore, loading, loadingMore, notFound, loadMore } = useGalleryEvent(eventId)

    if (loading) return <AlbumSkeleton />

    if (notFound || !event) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 pt-14 md:pt-[72px]">
                <p className="text-[0.95rem] text-foreground/70">Event not found.</p>
                <Link href="/gallery?tab=events" className={`${BACK_LINK} text-foreground/75 hover:text-foreground`}>
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Back to Events
                </Link>
            </div>
        )
    }

    return (
        <div className="flex min-h-screen w-full flex-col">
            {/* Cover banner */}
            <div className="relative h-[55vh] min-h-[400px] overflow-hidden bg-primary">
                <Image src={event.coverImage} alt={event.alt} fill priority unoptimized sizes="100vw" className="object-cover brightness-[0.85]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="site-container absolute inset-x-0 bottom-0 pb-10 md:pb-12">
                    <Link href="/gallery?tab=events" className={`${BACK_LINK} mb-4 text-white/80 hover:text-white`}>
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        All Events
                    </Link>
                    <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.2em] text-secondary">
                        <time dateTime={event.eventDate}>{formatDate(event.eventDate)}</time>
                    </p>
                    <h1 className="max-w-[760px] font-display font-bold leading-[1.02] text-white text-balance" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
                        {event.title}
                    </h1>
                </div>
            </div>

            <div className="site-container page-section">
                {/* Description and counts */}
                <div className="mb-10 flex flex-col gap-8 border-b border-border pb-10 md:flex-row md:items-start md:justify-between">
                    {event.description && (
                        <div className="flex max-w-[600px] items-start gap-5">
                            <span className="mt-[0.75rem] h-px w-8 shrink-0 bg-secondary" aria-hidden="true" />
                            <p className="text-[1.05rem] leading-[1.8] text-foreground/75">{event.description}</p>
                        </div>
                    )}
                    <dl className="flex shrink-0 items-center gap-10">
                        <AlbumStat value={event.photoCount} label="Photos" icon={Images} />
                        {event.videoCount > 0 && <AlbumStat value={event.videoCount} label="Videos" icon={Video} />}
                    </dl>
                </div>

                <SectionTag label="Album" as="h3" className="mb-8" />

                {photos.length > 0 ? (
                    <>
                        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                            {photos.map((photo, i) => (
                                <li key={photo.id} className="mb-4 break-inside-avoid overflow-hidden rounded-xl bg-muted">
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={photo.width}
                                        height={photo.height}
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        loading={i < 6 ? 'eager' : 'lazy'}
                                        unoptimized
                                    />
                                </li>
                            ))}
                        </ul>
                        <GalleryLoadMore shown={photos.length} total={total} noun="photos" hasMore={hasMore} loadingMore={loadingMore} onLoadMore={loadMore} />
                    </>
                ) : (
                    <GalleryEmpty>No photos in this album yet.</GalleryEmpty>
                )}
            </div>
        </div>
    )
}
