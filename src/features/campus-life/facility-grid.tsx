import Image from "next/image"
import type { FacilityItem } from "./campus-life"

/** Facilities as photo-above-text items (no boxes); items without a photo show just the text. */
export function FacilityGrid({ items }: { items: FacilityItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((space) => (
        <li key={space.id ?? space.name}>
          {space.image && (
            <div className="relative mb-5 aspect-[3/2] overflow-hidden rounded-3xl bg-muted">
              <Image src={space.image} alt={space.alt ?? space.name} fill unoptimized className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            </div>
          )}
          <h3 className="font-heading text-[1.25rem] font-semibold tracking-tight text-foreground">{space.name}</h3>
          <p className="mt-2 text-[0.98rem] leading-[1.75] text-foreground/75">{space.description}</p>
        </li>
      ))}
    </ul>
  )
}
