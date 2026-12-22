import Link from "next/link"
import { headingStyle } from "@/styles/font"
import { formatDate } from "@/lib/format-date"
import type { HomeNewsPost } from "@/features/home/home-queries"

/** Original HDM news card look: darker translucent navy, serif headline, faint date, "Read More". */
const CARD_BG = "oklch(from var(--primary) calc(l - 0.05) c h / 0.5)"

export function NewsCard({ item }: { item: HomeNewsPost }) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-2xl p-6 lg:p-8" style={{ background: CARD_BG }}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="flex-1 text-base font-bold leading-snug text-primary-foreground" style={headingStyle}>
          {item.headline}
        </h3>
        <time
          dateTime={item.published_at}
          className="shrink-0 pt-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/50"
        >
          {formatDate(item.published_at)}
        </time>
      </div>
      <p className="line-clamp-2 text-sm font-light leading-relaxed text-primary-foreground/65">{item.excerpt}</p>
      <Link
        href={`/news-&-announcements/${item.slug}`}
        aria-label={`Read more about ${item.headline}`}
        className="mt-auto self-start text-xs font-bold uppercase tracking-widest text-primary-foreground underline underline-offset-4 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        Read More
      </Link>
    </article>
  )
}
