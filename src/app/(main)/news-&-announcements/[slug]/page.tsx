import type { Metadata } from "next"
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
  return {
    title: post.headline,
    description: post.excerpt || "Read the latest news from HDM Heaven's Dew Montessori.",
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.headline,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: post.image ? [{ url: post.image, alt: post.imageAlt }] : [],
    },
    twitter: { card: "summary_large_image", title: post.headline, description: post.excerpt },
  }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post)
  return <NewsDetailPage post={post} related={related} />
}
