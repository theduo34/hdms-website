import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CategoryBadge } from './category-badge'
import { postHref, type Post } from './news'

/** The featured story: large photo beside the headline. It is the first thing on the page, so its image loads first. */
export function NewsFeatured({ post }: { post: Post }) {
    return (
        <Link
            href={postHref(post.slug)}
            className="group grid overflow-hidden rounded-2xl border border-border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:grid-cols-2"
        >
            <div className="relative min-h-60 overflow-hidden bg-muted lg:min-h-115">
                <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <span className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-secondary-foreground">Featured</span>
                <CategoryBadge category={post.category} label={post.categoryLabel} className="absolute bottom-4 left-4" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
                <time dateTime={post.publishedAt} className="mb-3 text-[13px] text-foreground/60">{post.date}</time>
                <h2 className="font-display font-bold leading-[1.15] text-foreground" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)' }}>
                    {post.headline}
                </h2>
                {post.excerpt && <p className="mt-4 text-[1rem] leading-[1.8] text-foreground/75">{post.excerpt}</p>}
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
                    Read Full Story
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
            </div>
        </Link>
    )
}
