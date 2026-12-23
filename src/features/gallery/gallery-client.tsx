'use client'

import { useState, useCallback, useEffect } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { GalleryHeader } from './gallery-header'
import { GalleryFilterBar } from './gallery-filter-bar'
import { GalleryPhotos } from './gallery-photos'
import { GalleryVideos } from './gallery-videos'
import { GalleryEvents } from './gallery-events'
import { GalleryLightbox, type LightboxItem } from './gallery-lightbox'
import { useGallery } from '@/hooks/gallery/use-gallery'
import { searchGallery, fetchGalleryCounts, type GalleryCounts } from './gallery-api'
import {
    subFilters,
    type MainCategory, type SubCategory,
    type GalleryPhoto, type GalleryVideo, type GalleryEvent,
} from './gallery'
import { GalleryFollowSection } from './gallery-follow-section'

const VALID_MAINS = new Set<MainCategory>(['photos', 'videos', 'events'])

function resolveMain(raw: string | null): MainCategory {
    return VALID_MAINS.has(raw as MainCategory) ? (raw as MainCategory) : 'photos'
}

function resolveSub(raw: string | null): SubCategory {
    if (!raw || raw === 'all') return 'all'
    return raw as SubCategory
}

export default function GalleryClient() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()

    const [activeMain, setActiveMain] = useState<MainCategory>(() => resolveMain(searchParams.get('tab')))
    const [activeSub, setActiveSub] = useState<SubCategory>(() => resolveSub(searchParams.get('filter')))
    const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null)
    const [isSearchMode, setIsSearchMode] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [counts, setCounts] = useState<GalleryCounts>({ photos: 0, videos: 0, events: 0 })

    useEffect(() => {
        fetchGalleryCounts().then(setCounts).catch(() => {})
    }, [])

    const { items, total, loading, loadingMore, hasMore, loadMore } = useGallery(activeMain, activeSub)

    // Keep header tab count in sync with the live gallery query total
    useEffect(() => {
        if (!loading) {
            setCounts(prev => ({ ...prev, [activeMain]: total }))
        }
    }, [total, loading, activeMain])

    const updateUrl = useCallback((tab: MainCategory, filter: SubCategory) => {
        const params = new URLSearchParams()
        params.set('tab', tab)
        if (filter !== 'all') params.set('filter', filter)
        router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }, [router, pathname])

    const handleMainChange = useCallback((main: MainCategory) => {
        setActiveMain(main)
        setActiveSub('all')
        setLightboxItem(null)
        setIsSearchMode(false)
        setSearchTerm('')
        updateUrl(main, 'all')
    }, [updateUrl])

    const handleSubChange = useCallback((sub: SubCategory) => {
        setActiveSub(sub)
        setLightboxItem(null)
        updateUrl(activeMain, sub)
    }, [activeMain, updateUrl])

    const handleSearchToggle = useCallback(() => {
        setIsSearchMode(prev => !prev)
        if (isSearchMode) setSearchTerm('')
    }, [isSearchMode])

    const handleSearch = useCallback((term: string) => {
        setSearchTerm(term)
    }, [])

    const openLightbox = useCallback((item: LightboxItem) => setLightboxItem(item), [])
    const closeLightbox = useCallback(() => setLightboxItem(null), [])

    const goPrev = useCallback(() => {
        if (!lightboxItem) return
        const list = displayItems as LightboxItem[]
        const idx = list.findIndex(p => p.id === lightboxItem.id)
        if (idx > 0) setLightboxItem(list[idx - 1])
    }, [lightboxItem, items]) // eslint-disable-line react-hooks/exhaustive-deps

    const goNext = useCallback(() => {
        if (!lightboxItem) return
        const list = displayItems as LightboxItem[]
        const idx = list.findIndex(p => p.id === lightboxItem.id)
        if (idx < list.length - 1) setLightboxItem(list[idx + 1])
    }, [lightboxItem, items]) // eslint-disable-line react-hooks/exhaustive-deps

    const currentSubFilters = subFilters[activeMain].map((f: { id: SubCategory; label: string }) => ({
        ...f,
        count: f.id === 'all' ? total : undefined,
    }))

    const isSearchActive = isSearchMode && searchTerm.trim().length > 0
    const displayItems = isSearchActive ? searchGallery(items, searchTerm) : items

    return (
        <>
            <GalleryHeader activeMain={activeMain} onMainChange={handleMainChange} counts={counts} />

            <GalleryFilterBar
                active={activeSub}
                filters={currentSubFilters}
                onChange={handleSubChange}
                isSearchMode={isSearchMode}
                onSearchToggle={handleSearchToggle}
                searchTerm={searchTerm}
                onSearch={handleSearch}
            />

            <section aria-labelledby="gallery-results-heading" className="site-container page-section">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                    <div className="section-tag">
                        <span aria-hidden="true" className="block h-px w-6 shrink-0 bg-secondary" />
                        <h2 id="gallery-results-heading" className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/70">
                            {isSearchActive ? (
                                <>Results for &ldquo;{searchTerm}&rdquo;</>
                            ) : (
                                <>
                                    {activeMain === 'photos' && 'Photographs'}
                                    {activeMain === 'videos' && 'Video Library'}
                                    {activeMain === 'events' && 'Event Albums'}
                                    {activeSub !== 'all' && (
                                        <span className="font-normal">
                                            {' · '}{currentSubFilters.find(f => f.id === activeSub)?.label}
                                        </span>
                                    )}
                                </>
                            )}
                        </h2>
                    </div>
                    {(!loading || isSearchActive) && (
                        <span className="text-[12px] uppercase tracking-[0.12em] text-foreground/60 tabular-nums">
                            {displayItems.length}{!isSearchActive && ` of ${total}`}
                        </span>
                    )}
                </div>

                {activeMain === 'photos' && (
                    <GalleryPhotos
                        photos={displayItems as GalleryPhoto[]}
                        loading={loading && !isSearchActive}
                        loadingMore={loadingMore}
                        hasMore={hasMore && !isSearchActive}
                        total={isSearchActive ? displayItems.length : total}
                        onOpen={openLightbox}
                        onLoadMore={loadMore}
                    />
                )}

                {activeMain === 'videos' && (
                    <GalleryVideos
                        videos={displayItems as GalleryVideo[]}
                        loading={loading && !isSearchActive}
                        loadingMore={loadingMore}
                        hasMore={hasMore && !isSearchActive}
                        total={isSearchActive ? displayItems.length : total}
                        onOpen={openLightbox}
                        onLoadMore={loadMore}
                    />
                )}

                {activeMain === 'events' && (
                    <GalleryEvents
                        events={displayItems as GalleryEvent[]}
                        loading={loading && !isSearchActive}
                        loadingMore={loadingMore}
                        hasMore={hasMore && !isSearchActive}
                        total={isSearchActive ? displayItems.length : total}
                        onLoadMore={loadMore}
                    />
                )}
            </section>

            <GalleryFollowSection />

            {(activeMain === 'photos' || activeMain === 'videos') && (
                <GalleryLightbox
                    item={lightboxItem}
                    items={displayItems as LightboxItem[]}
                    onClose={closeLightbox}
                    onPrev={goPrev}
                    onNext={goNext}
                />
            )}
        </>
    )
}
