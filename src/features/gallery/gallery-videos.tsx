'use client'

import { AnimatePresence } from 'motion/react'
import { GalleryEmpty } from './gallery-empty'
import { GalleryLoadMore } from './gallery-load-more'
import { VideoItem } from './video-item'
import { VideoSkeleton } from './video-skeleton'
import { type GalleryVideo } from './gallery'

interface Props {
    videos: GalleryVideo[]
    loading: boolean
    loadingMore: boolean
    hasMore: boolean
    total: number
    onOpen: (video: GalleryVideo) => void
    onLoadMore: () => void
}

const GRID = 'grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4'

export function GalleryVideos({ videos, loading, loadingMore, hasMore, total, onOpen, onLoadMore }: Props) {
    if (loading) {
        return (
            <div className={GRID} aria-busy="true" aria-label="Loading videos">
                {Array.from({ length: 8 }).map((_, i) => <VideoSkeleton key={i} i={i} />)}
            </div>
        )
    }
    if (videos.length === 0) return <GalleryEmpty>No videos in this category yet.</GalleryEmpty>

    return (
        <>
            <AnimatePresence mode="popLayout">
                <div className={GRID}>
                    {videos.map((video, i) => <VideoItem key={video.id} video={video} index={i} onOpen={onOpen} />)}
                </div>
            </AnimatePresence>
            <GalleryLoadMore shown={videos.length} total={total} noun="videos" hasMore={hasMore} loadingMore={loadingMore} onLoadMore={onLoadMore} />
        </>
    )
}
