import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { getDepartmentLabel } from "@/features/admin/news/news-data"
import { CategoryBadge } from "./category-badge"
import { RelatedCard } from "./related-article"
import { NEWS_PATH, type Post } from "./news"

/**
 * Article page (layout A, the original): a wide photo across the top, then a narrow column with
 * breadcrumb, category and date, serif headline, a short gold line and the text. Related posts below.
 */
export function ArticleDetail({ post, related }: { post: Post; related: Post[] }) {
    return (
        <main className="flex min-h-screen w-full flex-col bg-background pt-14 md:pt-[72px]">
            {/* Shown at once (largest element on screen), so it is not animated in */}
            <figure className="relative aspect-4/3 max-h-[560px] w-full overflow-hidden bg-muted sm:aspect-21/9">
                <Image src={post.image} alt={post.imageAlt} fill unoptimized priority sizes="100vw" className="object-cover" />
            </figure>

            <article className="mx-auto w-full max-w-[760px] px-4 py-10 sm:px-8 md:py-14">
                <AnimateInView yOffset={12} duration={0.6} once>
                    <nav aria-label="Breadcrumb" className="mb-8">
                        <ol className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/60">
                            <li>
                                <Link href={NEWS_PATH} className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-foreground">
                                    <ArrowLeft className="size-3.5" aria-hidden="true" /> News
                                </Link>
                            </li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="truncate text-foreground">{post.categoryLabel}</li>
                        </ol>
                    </nav>
                </AnimateInView>

                <AnimateInView yOffset={16} duration={0.7} delay={0.05} once>
                    <div className="mb-6 flex flex-wrap items-center gap-3 text-[13px] text-foreground/65">
                        <CategoryBadge category={post.category} label={post.categoryLabel} />
                        <time dateTime={post.publishedAt}>{post.date}</time>
                        <span aria-hidden="true" className="size-1 rounded-full bg-foreground/30" />
                        <span>{getDepartmentLabel(post.author_tag)}</span>
                    </div>
                    <h1 className="font-display font-bold leading-[1.1] text-foreground text-balance" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
                        {post.headline}
                    </h1>
                    <div aria-hidden="true" className="mb-8 mt-8 h-0.5 w-16 bg-secondary" />
                </AnimateInView>

                <AnimateInView yOffset={16} duration={0.8} delay={0.1} once>
                    <div className="space-y-6">
                        {post.content.map((block, i) =>
                            block.type === "pullquote" ? (
                                <blockquote key={i} className="my-10 border-l-[3px] border-secondary pl-7 font-display text-[1.3rem] italic leading-[1.55] text-foreground">
                                    {block.text}
                                </blockquote>
                            ) : (
                                <p key={i} className="text-[1.05rem] leading-[1.9] text-foreground/80">
                                    {block.text}
                                </p>
                            ),
                        )}
                    </div>
                </AnimateInView>

                <div className="mt-10 border-t border-border pt-8">
                    <Link href={NEWS_PATH} className="group inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/70 transition-colors hover:text-foreground">
                        <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" /> Back to all news
                    </Link>
                </div>
            </article>

            {related.length > 0 && (
                <section aria-labelledby="related-heading" className="page-section bg-muted">
                    <div className="site-container">
                        <AnimateInView yOffset={16} once className="section-head">
                            <SectionTag label="More from HDM" />
                            <h2 id="related-heading" className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-foreground">
                                You might also like
                            </h2>
                        </AnimateInView>
                        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:gap-y-16 lg:grid-cols-3 lg:gap-x-10">
                            {related.map((p, i) => (
                                <li key={p.id}>
                                    <AnimateInView yOffset={16} delay={i * 0.06} once className="h-full">
                                        <RelatedCard post={p} />
                                    </AnimateInView>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}
        </main>
    )
}
