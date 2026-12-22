import Image from 'next/image'
import Link from 'next/link'
import type { Post } from './news'
import { postHref } from './news'

/**
 * One post (design B, "clean editorial"): no box - a rounded photo, a small "Category · date" line,
 * the headline in the serif title font and a two-line summary. The whole card is the link and lifts on hover.
 */
export function NewsCard({ post, headingLevel = 'h3' }: { post: Post; headingLevel?: 'h2' | 'h3' }) {
    const Heading = headingLevel
    return (
        <Link
            href={postHref(post.slug)}
            className="group flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
        >
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-[0_14px_32px_rgba(0,22,87,0.12)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
            </div>
            <p className="mt-4 text-[12px] uppercase tracking-[0.08em] text-foreground/60">
                <span className="font-bold text-foreground">{post.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={post.publishedAt}>{post.date}</time>
            </p>
            <Heading className="mt-2 font-display text-[1.3rem] font-bold leading-[1.25] text-foreground underline-offset-4 decoration-secondary decoration-2 group-hover:underline">
                {post.headline}
            </Heading>
            {post.excerpt && <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-foreground/70">{post.excerpt}</p>}
        </Link>
    )
}
