export type PostCategory = 'news' | 'announcement' | 'event' | 'press'

export interface ArticleContent {
    type: 'paragraph' | 'pullquote'
    text: string
}

export interface Post {
    id: string
    slug: string
    category: PostCategory
    categoryLabel: string
    /** ISO timestamp, for <time dateTime> and structured data */
    publishedAt: string
    /** Display date, e.g. "6 September 2026" */
    date: string
    image: string
    imageAlt: string
    headline: string
    excerpt: string
    author: string
    author_tag: string
    content: ArticleContent[]
}

export interface Announcement {
    id: string
    slug: string
    headline: string
    excerpt: string
    publishedAt: string
    date: string
}

export type TermStatus = 'past' | 'current' | 'upcoming'

export interface TermRow {
    name: string
    /** "6 Jan – 28 Mar 2026" */
    range: string
    /** "12 weeks" */
    duration: string
    status: TermStatus
    isBreak: boolean
}

/** The term to highlight: the one running today, else the next one, else the last one. */
export interface TermSpotlight {
    term: TermRow
    /** Current term only: week number and total weeks, for the progress bar */
    week?: number
    weeks?: number
    /** Upcoming term only: days until it starts */
    daysToStart?: number
}

export type NewsFilter = PostCategory | 'all'

export const NEWS_FILTERS: { id: NewsFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'news', label: 'News' },
    { id: 'announcement', label: 'Announcements' },
    { id: 'event', label: 'Events' },
    { id: 'press', label: 'Press' },
]

export const NEWS_PATH = '/news-&-announcements'
export const postHref = (slug: string) => `${NEWS_PATH}/${slug}`
