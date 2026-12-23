import Image from "next/image"
import { getMediaUrl } from "@/lib/media"
import type { TestimonialItem } from "@/features/home/cards/parent-voice-card"

/** One parent's words: the quote in serif, then name, child's class and photo (or initial). */
export function TestimonialCard({ item }: { item: TestimonialItem }) {
  const imageUrl = item.asset?.storage_path ? getMediaUrl(item.asset.storage_path) : null

  return (
    <figure className="flex h-full flex-col rounded-3xl bg-background p-7 md:p-8">
      <blockquote className="flex-1 font-display text-[1.2rem] leading-[1.5] text-foreground">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-[0.95rem] font-bold text-foreground/70">
          {imageUrl ? (
            <Image src={imageUrl} alt="" fill sizes="44px" className="object-cover object-top" unoptimized />
          ) : (
            item.parent_name.charAt(0).toUpperCase()
          )}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-heading text-[1rem] font-semibold text-foreground">{item.parent_name}</span>
          {item.child_year && <span className="block text-[13px] text-foreground/60">Parent · {item.child_year}</span>}
        </span>
      </figcaption>
    </figure>
  )
}
