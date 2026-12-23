'use client'

import { AnimatePresence } from 'motion/react'
import { GalleryEmpty } from './gallery-empty'
import { GalleryLoadMore } from './gallery-load-more'
import { PhotoItem } from './photo-item'
import { PhotoSkeleton } from './photo-skeleton'
import { type GalleryPhoto } from './gallery'

interface Props {
    photos: GalleryPhoto[]
    loading: boolean
    loadingMore: boolean
    hasMore: boolean
    total: number
    onOpen: (photo: GalleryPhoto) => void
    onLoadMore: () => void
}

export function GalleryPhotos({ photos, loading, loadingMore, hasMore, total, onOpen, onLoadMore }: Props) {
    if (loading) {
        return (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-busy="true" aria-label="Loading photos">
                {Array.from({ length: 9 }).map((_, i) => <PhotoSkeleton key={i} i={i} />)}
            </div>
        )
    }
    if (photos.length === 0) return <GalleryEmpty>No photos in this category yet.</GalleryEmpty>

    return (
        <>
            <AnimatePresence mode="popLayout">
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                    {photos.map((photo, i) => <PhotoItem key={photo.id} photo={photo} index={i} onOpen={onOpen} />)}
                </div>
            </AnimatePresence>
            <GalleryLoadMore shown={photos.length} total={total} noun="photos" hasMore={hasMore} loadingMore={loadingMore} onLoadMore={onLoadMore} />
        </>
    )
}
