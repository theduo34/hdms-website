import type { MetadataRoute } from 'next'
import { postHref } from '@/features/news/news'
import { SITE_PAGES } from '@/lib/llms/site-pages'
import { absoluteUrl, isSampleSlug } from '@/lib/site'
import { createPublicClient } from '@/lib/supabase/public'

/** Rebuilt at most once an hour so new articles and albums are listed for search engines. */
export const revalidate = 3600

/** Sitemap URLs go into XML as they are, so the & in /news-&-announcements must be escaped. */
const xmlUrl = (path: string) => absoluteUrl(path).replace(/&/g, '&amp;')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const db = createPublicClient()
    const [posts, albums] = await Promise.all([
        db.from('news_posts').select('slug, published_at').order('published_at', { ascending: false }),
        db.from('gallery_events').select('id, created_at'),
    ])

    const postRows = ((posts.data ?? []) as { slug: string; published_at: string }[]).filter((p) => !isSampleSlug(p.slug))
    const albumRows = (albums.data ?? []) as { id: string; created_at: string }[]
    const newest = postRows[0]?.published_at

    return [
        ...SITE_PAGES.map((page) => ({
            url: xmlUrl(page.path === '/' ? '' : page.path),
            // News pages change whenever an article is published; other pages have no stored edit date
            lastModified: page.path === '/news-&-announcements' && newest ? new Date(newest) : undefined,
            changeFrequency: page.changeFrequency,
            priority: page.priority,
        })),
        ...postRows.map((p) => ({
            url: xmlUrl(postHref(p.slug)),
            lastModified: new Date(p.published_at),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
        ...albumRows.map((a) => ({
            url: xmlUrl(`/gallery/events/${a.id}`),
            lastModified: new Date(a.created_at),
            changeFrequency: 'monthly' as const,
            priority: 0.4,
        })),
    ]
}
