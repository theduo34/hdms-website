import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from 'next'
import { NewsPage } from '@/components/pages/news/news-page'
import { getNewsPageData } from '@/features/news/news-queries'

/** Rebuilt in the background at most every 5 minutes; admin edits refresh it straight away. */
export const revalidate = 300

export const metadata: Metadata = pageMetadata("/news-&-announcements", {
  title: "News & Announcements",
  description: "The latest news, updates, and announcements from HDM Heaven's Dew Montessori. Stay informed about everything happening at our school in Koforidua, Ghana.",
  alternates: { canonical: "/news-&-announcements" },
  openGraph: {
    title: "News & Announcements",
    description: "From academic achievements to school updates - get the latest news directly from HDM Heaven's Dew Montessori, Koforidua.",
    url: "https://www.hdm.edu.gh/news-&-announcements",
  },
  twitter: {
    title: "News & Announcements",
    description: "From academic achievements to school updates - get the latest news directly from HDM Heaven's Dew Montessori, Koforidua.",
  },
})

export default async function NewsAndAnnouncementsPage() {
  const data = await getNewsPageData()
  return <NewsPage data={data} />
}
