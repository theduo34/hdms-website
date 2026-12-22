import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionTag } from "@/components/shared/section-tag"
import { getDepartmentLabel } from "@/features/admin/news/news-data"
import { CategoryBadge } from "./category-badge"
import { RelatedCard } from "./related-article"
import { NEWS_PATH, type Post } from "./news"

/** Article layout: cover photo, breadcrumb, meta line, headline and a readable single column of text. */
export function ArticleDetail({ post, related }: { post: Post; related: Post[] }) {
    return (
        <main className="flex min-h-screen w-full flex-col bg-background">
            {/* Cover sits under the fixed header, like the page banners */}
            <div className="relative aspect-16/9 max-h-140 w-full overflow-hidden bg-muted md:aspect-21/9">
                <Image src={post.image} alt={post.imageAlt} fill unoptimized priority sizes="100vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
            </div>

            <article className="site-container page-section">
                <div className="mx-auto max-w-[720px]">
                    <AnimateInView yOffset={12} duration={0.6} once>
                        <nav aria-label="Breadcrumb" className="mb-8">
                            <ol className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/60">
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
                        <div className="mb-5 flex flex-wrap items-center gap-3 text-[13px] text-foreground/65">
                            <CategoryBadge category={post.category} label={post.categoryLabel} className="bg-muted" />
                            <time dateTime={post.publishedAt}>{post.date}</time>
                            <span aria-hidden="true" className="size-1 rounded-full bg-foreground/30" />
                            <span>{getDepartmentLabel(post.author_tag)}</span>
                        </div>
                        <h1 className="font-display font-bold leading-[1.1] tracking-[-0.01em] text-foreground" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}>
                            {post.headline}
                        </h1>
                        <span aria-hidden="true" className="mt-8 block h-[3px] w-12 rounded-full bg-secondary" />
                    </AnimateInView>

                    <AnimateInView yOffset={16} duration={0.8} delay={0.12} once>
                        <div className="mt-8 space-y-6">
                            {post.content.map((block, i) =>
                                block.type === "pullquote" ? (
                                    <blockquote key={i} className="my-10 border-l-[3px] border-secondary pl-6 font-heading text-[1.3rem] font-medium italic leading-[1.5] text-foreground">
                                        {block.text}
                                    </blockquote>
                                ) : (
                                    <p key={i} className="text-[1.05rem] leading-[1.85] text-foreground/80">{block.text}</p>
                                ),
                            )}
                        </div>
                    </AnimateInView>

                    <div className="mt-12 border-t border-border pt-8">
                        <Link href={NEWS_PATH} className="group inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-foreground">
                            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" /> Back to all news
                        </Link>
                    </div>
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
                        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
