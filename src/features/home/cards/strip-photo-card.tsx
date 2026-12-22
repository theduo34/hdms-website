import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import type { StripPhoto } from "@/features/home/home-queries"

/** One gold-framed photo in the home photo strip. `decorative` copies are hidden from assistive tech. */
export function StripPhotoCard({
  photo,
  raised,
  decorative = false,
}: {
  photo: StripPhoto
  raised: boolean
  decorative?: boolean
}) {
  const [title, location] = photo.caption.split("·").map((s) => s.trim())
  const linkProps = decorative ? { tabIndex: -1 } : {}

  return (
    <div
      className={cn(
        "group relative h-77.5 w-77.5 shrink-0 overflow-hidden rounded-lg border-6 border-secondary",
        raised ? "-translate-y-7" : "translate-y-7",
      )}
    >
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        fill
        sizes="310px"
        loading="lazy"
        draggable={false}
        className="object-cover"
        unoptimized
      />

      {/* Desktop: reveal on hover or keyboard focus */}
      <div className="absolute inset-3 hidden translate-y-[110%] flex-col items-center justify-center gap-5 rounded-md bg-secondary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 md:flex">
        <p className="text-center text-xl font-bold text-foreground">
          {title}
        </p>
        {location && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/70">{location}</p>
        )}
        <Link
          href="/campus-life/facilities"
          aria-label={`Learn more about ${title}`}
          className="flex h-11 items-center justify-center rounded-full border border-primary px-6 text-xs font-bold uppercase tracking-widest text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          {...linkProps}
        >
          Learn more
        </Link>
      </div>

      {/* Mobile: always-visible bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between bg-secondary px-3 py-2.5 md:hidden">
        <p className="mr-2 flex-1 truncate text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">
          {location ?? title}
        </p>
        <Link
          href="/campus-life/facilities"
          aria-label={`Learn more about ${title}`}
          className="shrink-0 whitespace-nowrap rounded-full border border-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          {...linkProps}
        >
          Learn more
        </Link>
      </div>
    </div>
  )
}
