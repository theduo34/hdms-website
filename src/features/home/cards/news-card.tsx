import Link from "next/link"
import { headingStyle } from "@/styles/font"
import { formatDate } from "@/lib/format-date"
import type { HomeNewsPost } from "@/features/home/home-queries"

/** News card on the light news section: white, serif headline, date, "Read More". The minimum heights keep the original card size when headlines are short. */
export function NewsCard({ item }: { item: HomeNewsPost }) {
  return (
    <article className="flex h-full min-h-[268px] flex-col gap-6 rounded-2xl bg-background p-6 ring-1 ring-inset ring-foreground/10 lg:min-h-[240px] lg:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="flex-1 text-base font-bold leading-snug text-foreground" style={headingStyle}>
          {item.headline}
        </h3>
        <time
          dateTime={item.published_at}
          className="shrink-0 pt-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/70"
        >
          {formatDate(item.published_at)}
        </time>
      </div>
      <p className="line-clamp-2 text-sm leading-relaxed text-foreground/70">{item.excerpt}</p>
      <Link
        href={`/news-&-announcements/${item.slug}`}
        aria-label={`Read more about ${item.headline}`}
        className="mt-auto self-start text-xs font-bold uppercase tracking-widest text-foreground underline underline-offset-4 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Read More
      </Link>
    </article>
  )
}
