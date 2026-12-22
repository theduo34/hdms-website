import { NewsHeader } from '@/features/news/news-header'
import { NewsBrowser } from '@/features/news/news-browser'
import { NewsInfoSection } from '@/features/news/news-info-section'
import type { NewsPageData } from '@/features/news/news-queries'

/** News & Announcements: banner, filterable posts, then term dates and announcements. All data comes from the server. */
export function NewsPage({ data }: { data: NewsPageData }) {
    return (
        <main className="flex min-h-screen w-full flex-col bg-background">
            <NewsHeader />
            <NewsBrowser posts={data.posts} featuredId={data.featuredId} />
            <NewsInfoSection termDates={data.termDates} spotlight={data.spotlight} announcements={data.announcements} academicYear={data.academicYear} />
        </main>
    )
}
