import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'
import { getMediaUrl } from '@/lib/media'
import type { Announcement, Post, PostCategory, TermRow, TermSpotlight } from './news'

/**
 * Server-side news data (import only from server components). Uses the cookie-free public client so the news pages are
 * statically generated and refreshed (ISR), and the admin API revalidates them on change.
 * Every query fails soft to empty data so a database hiccup never breaks the page.
 */

const POST_FIELDS =
    'id, slug, category, category_label, headline, excerpt, author, author_tag, featured, published_at, content, cover:media_assets(storage_path, alt)'

type Cover = { storage_path: string | null; alt: string | null }
type RawPost = {
    id: string
    slug: string
    category: PostCategory
    category_label: string | null
    headline: string
    excerpt: string | null
    author: string | null
    author_tag: string | null
    featured: boolean
    published_at: string
    content: Post['content'] | null
    cover: Cover | Cover[] | null
}

// Ghana is on GMT all year; fixing the zone keeps server and browser dates identical.
const TZ = 'Africa/Accra'
const fmtLong = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ })
const fmtShort = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: TZ })

const CATEGORY_LABELS: Record<PostCategory, string> = { news: 'News', announcement: 'Announcement', event: 'Event', press: 'Press' }

function mapPost(row: RawPost): Post {
    const cover = Array.isArray(row.cover) ? row.cover[0] : row.cover
    return {
        id: row.id,
        slug: row.slug,
        category: row.category,
        categoryLabel: row.category_label || CATEGORY_LABELS[row.category],
        publishedAt: row.published_at,
        date: fmtLong(row.published_at),
        image: getMediaUrl(cover?.storage_path ?? null),
        imageAlt: cover?.alt || row.headline,
        headline: row.headline,
        excerpt: row.excerpt ?? '',
        author: row.author ?? '',
        author_tag: row.author_tag ?? 'ict-directorate',
        content: row.content ?? [],
    }
}

export interface NewsPageData {
    /** All posts, newest first, including the featured one (featuredId) */
    posts: Post[]
    featuredId: string | null
    announcements: Announcement[]
    termDates: TermRow[]
    spotlight: TermSpotlight | null
    academicYear: string | null
}

async function getPosts(): Promise<{ posts: Post[]; featuredId: string | null }> {
    const { data, error } = await createPublicClient()
        .from('news_posts')
        .select(POST_FIELDS)
        .order('published_at', { ascending: false })
    if (error) {
        console.error('news posts:', error.message)
        return { posts: [], featuredId: null }
    }
    const rows = (data ?? []) as unknown as RawPost[]
    const featured = rows.find((r) => r.featured) ?? rows[0]
    return { posts: rows.map(mapPost), featuredId: featured?.id ?? null }
}

type TermDbRow = { name: string; start_date: string; end_date: string; is_break: boolean }

const isBreakTerm = (row: { name: string; is_break: boolean }) => row.is_break || /break|holiday|vacation/i.test(row.name)
const DAY = 864e5
const fmtDayMonth = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: TZ })

interface TermsData {
    termDates: TermRow[]
    spotlight: TermSpotlight | null
    academicYear: string | null
}

async function getTerms(): Promise<TermsData> {
    const { data, error } = await createPublicClient()
        .from('academic_terms')
        .select('name, start_date, end_date, is_break')
        .order('start_date', { ascending: true })
    const rows = (data ?? []) as unknown as TermDbRow[]
    if (error || !rows.length) {
        if (error) console.error('academic terms:', error.message)
        return { termDates: [], spotlight: null, academicYear: null }
    }

    // Status comes from today's date, not a stored flag, so it can never go stale.
    const today = new Date().toISOString().slice(0, 10)
    const termDates: TermRow[] = rows.map((row) => {
        const weeks = Math.max(1, Math.round((Date.parse(row.end_date) - Date.parse(row.start_date)) / (7 * DAY)))
        return {
            name: row.name,
            range: `${fmtDayMonth(row.start_date)} – ${fmtShort(row.end_date)}`,
            duration: `${weeks} week${weeks === 1 ? '' : 's'}`,
            status: today < row.start_date ? 'upcoming' : today > row.end_date ? 'past' : 'current',
            isBreak: isBreakTerm(row),
        }
    })

    // Highlight: the term running today, else the next one, else the last one
    const idx = (() => {
        const current = rows.findIndex((r, i) => termDates[i].status === 'current')
        if (current >= 0) return current
        const next = rows.findIndex((r, i) => termDates[i].status === 'upcoming')
        return next >= 0 ? next : rows.length - 1
    })()
    const row = rows[idx]
    const term = termDates[idx]
    const spotlight: TermSpotlight = { term }
    if (term.status === 'current') {
        spotlight.weeks = Math.max(1, Math.ceil((Date.parse(row.end_date) - Date.parse(row.start_date) + DAY) / (7 * DAY)))
        spotlight.week = Math.min(spotlight.weeks, Math.floor((Date.parse(today) - Date.parse(row.start_date)) / (7 * DAY)) + 1)
    } else if (term.status === 'upcoming') {
        spotlight.daysToStart = Math.ceil((Date.parse(row.start_date) - Date.parse(today)) / DAY)
    }

    const firstYear = rows[0].start_date.slice(0, 4)
    const lastYear = rows[rows.length - 1].end_date.slice(0, 4)
    return { termDates, spotlight, academicYear: firstYear === lastYear ? firstYear : `${firstYear} / ${lastYear}` }
}

export async function getNewsPageData(): Promise<NewsPageData> {
    const [{ posts, featuredId }, { termDates, spotlight, academicYear }] = await Promise.all([getPosts(), getTerms()])
    const announcements: Announcement[] = posts
        .filter((p) => p.category === 'announcement')
        .slice(0, 3) // latest three; the rest are one click away
        .map(({ id, slug, headline, excerpt, publishedAt, date }) => ({ id, slug, headline, excerpt, publishedAt, date }))
    return { posts, featuredId, announcements, termDates, spotlight, academicYear }
}

/** One article by slug. Cached per request, so metadata and the page share one query. */
export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
    const { data, error } = await createPublicClient().from('news_posts').select(POST_FIELDS).eq('slug', slug).maybeSingle()
    if (error) console.error('news post:', error.message)
    return data ? mapPost(data as unknown as RawPost) : null
})

/** Up to three other posts: same category first, then the latest of any category. */
export async function getRelatedPosts(post: Post): Promise<Post[]> {
    const db = createPublicClient()
    const { data: same } = await db.from('news_posts').select(POST_FIELDS).neq('id', post.id).eq('category', post.category).order('published_at', { ascending: false }).limit(3)
    let rows = (same ?? []) as unknown as RawPost[]
    if (rows.length < 3) {
        const { data: any } = await db.from('news_posts').select(POST_FIELDS).neq('id', post.id).order('published_at', { ascending: false }).limit(6)
        const extra = ((any ?? []) as unknown as RawPost[]).filter((r) => !rows.some((x) => x.id === r.id))
        rows = [...rows, ...extra].slice(0, 3)
    }
    return rows.map(mapPost)
}

/** Slugs to pre-render at build time; newer posts are rendered on first visit. */
export async function getAllPostSlugs(): Promise<string[]> {
    const { data } = await createPublicClient().from('news_posts').select('slug')
    return ((data ?? []) as unknown as { slug: string }[]).map((r) => r.slug)
}
