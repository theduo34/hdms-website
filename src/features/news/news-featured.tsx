import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { postHref, type Post } from './news'

/**
 * The featured story, in the same clean editorial style as the cards (no box):
 * a large rounded photo with the story beside it on laptops and under it on phones.
 * It is the first thing on the page, so its image loads first.
 */
export function NewsFeatured({ post }: { post: Post }) {
    return (
        <Link
            href={postHref(post.slug)}
            className="group grid items-center gap-8 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 lg:grid-cols-[1.35fr_1fr] lg:gap-14"
        >
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_rgba(0,22,87,0.14)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 lg:aspect-16/11">
                <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
            </div>

            <div className="flex flex-col">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] uppercase tracking-[0.08em] text-foreground/60">
                    <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-secondary-foreground">Featured</span>
                    <span>
                        <span className="font-bold text-foreground">{post.categoryLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <time dateTime={post.publishedAt}>{post.date}</time>
                    </span>
                </p>
                <h2
                    className="mt-5 font-display font-bold leading-[1.12] text-foreground underline-offset-[6px] decoration-secondary decoration-2 group-hover:underline"
                    style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
                >
                    {post.headline}
                </h2>
                {post.excerpt && <p className="mt-5 line-clamp-4 text-[1.05rem] leading-[1.8] text-foreground/75">{post.excerpt}</p>}
                <span className="mt-7 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground">
                    Read Full Story
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
            </div>
        </Link>
    )
}
