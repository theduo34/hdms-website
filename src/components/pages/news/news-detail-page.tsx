import { ArticleDetail } from "@/features/news/article-details"
import { postHref, type Post } from "@/features/news/news"

const SITE = "https://www.hdm.edu.gh"

/** One article page, with NewsArticle structured data for search engines. */
export function NewsDetailPage({ post, related }: { post: Post; related: Post[] }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: post.headline,
        description: post.excerpt,
        image: post.image ? [post.image] : undefined,
        datePublished: post.publishedAt,
        mainEntityOfPage: `${SITE}${postHref(post.slug)}`,
        author: { "@type": "Organization", name: "HDM Heaven's Dew Montessori" },
        publisher: { "@type": "Organization", name: "HDM Heaven's Dew Montessori", url: SITE },
    }

    return (
        <>
            <script
                type="application/ld+json"
                // Escape "<" so article text can never close the script tag
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <ArticleDetail post={post} related={related} />
        </>
    )
}
