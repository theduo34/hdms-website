'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { NewsFilterBar } from './news-filter-bar'
import { NewsFeatured } from './news-featured'
import { NewsGrid } from './news-grid'
import { NEWS_FILTERS, type NewsFilter, type Post } from './news'

const VALID = new Set<string>(NEWS_FILTERS.map((f) => f.id))
const toFilter = (raw: string | null): NewsFilter => (raw && VALID.has(raw) ? (raw as NewsFilter) : 'all')

/**
 * Filterable post list. Posts arrive already rendered from the server; the filter only hides and shows them.
 * The chosen category is kept in the URL (?filter=announcement) so it can be shared and survives Back.
 * The URL is read after mount (not with useSearchParams) so the full list stays in the pre-rendered HTML.
 */
export function NewsBrowser({ posts, featuredId }: { posts: Post[]; featuredId: string | null }) {
    const router = useRouter()
    const pathname = usePathname()
    const [active, setActive] = useState<NewsFilter>('all')

    useEffect(() => {
        const fromUrl = toFilter(new URLSearchParams(window.location.search).get('filter'))
        if (fromUrl !== 'all') setActive(fromUrl)
    }, [])

    const onChange = useCallback((filter: NewsFilter) => {
        setActive(filter)
        router.replace(filter === 'all' ? pathname : `${pathname}?filter=${filter}`, { scroll: false })
    }, [router, pathname])

    const filters = useMemo(
        () => NEWS_FILTERS.map((f) => ({ ...f, count: f.id === 'all' ? posts.length : posts.filter((p) => p.category === f.id).length })),
        [posts],
    )

    // "All" leads with the featured story; a category shows every post in it, featured included.
    const featured = active === 'all' ? posts.find((p) => p.id === featuredId) : undefined
    const list = active === 'all' ? posts.filter((p) => p.id !== featured?.id) : posts.filter((p) => p.category === active)

    return (
        <>
            <NewsFilterBar active={active} filters={filters} onChange={onChange} />
            <section aria-label="Posts" className="site-container page-section">
                {featured && (
                    <div className="mb-16 md:mb-20">
                        <NewsFeatured post={featured} />
                    </div>
                )}
                <NewsGrid posts={list} />
            </section>
        </>
    )
}
