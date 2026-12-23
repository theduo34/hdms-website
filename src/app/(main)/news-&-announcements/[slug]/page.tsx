import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { isRealPhoto } from "@/lib/media"
import { JsonLd } from "@/components/shared/json-ld"
import { breadcrumbSchema, newsArticleSchema } from "@/lib/structured-data"
import { notFound } from "next/navigation"
import { NewsDetailPage } from "@/components/pages/news/news-detail-page"
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/features/news/news-queries"
import { postHref } from "@/features/news/news"

/** Articles are pre-built and refreshed at most every 5 minutes; new slugs render on first visit. */
export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: "Article not found", robots: { index: false } }

  const url = postHref(post.slug)
  return pageMetadata(url, {
    title: post.headline,
    description: post.excerpt || "Read the latest news from HDM Heaven's Dew Montessori.",
    openGraph: {
      type: "article",
      title: post.headline,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      section: post.categoryLabel,
      // The article's own photo when it has one, otherwise the school share image with the headline
      ...(isRealPhoto(post.image) ? { images: [{ url: post.image, alt: post.imageAlt }] } : {}),
    },
  })
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post)
  const path = postHref(post.slug)
  return (
    <>
      <JsonLd
        data={[
          newsArticleSchema({ ...post, path }),
          breadcrumbSchema([
            { name: "News & Announcements", path: "/news-&-announcements" },
            { name: post.headline, path },
          ]),
        ]}
      />
      <NewsDetailPage post={post} related={related} />
    </>
  )
}
