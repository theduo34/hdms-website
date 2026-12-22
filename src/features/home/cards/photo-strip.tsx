import { StripPhotoCard } from "@/features/home/cards/strip-photo-card"
import type { StripPhoto } from "@/features/home/home-queries"

/** Seconds per photo; keeps the speed the same however many photos there are. */
const SECONDS_PER_PHOTO = 6

/**
 * Endless strip of campus photos. Rendered on the server; the movement is a CSS
 * animation that pauses on hover, on keyboard focus, from the news pause button,
 * and is replaced by a normal swipeable row when "reduce motion" is on.
 */
export function PhotoStrip({ photos, paused }: { photos: StripPhoto[]; paused: boolean }) {
  if (photos.length === 0) return null

  return (
    <div className="relative z-30" data-paused={paused}>
      <div
        className="overflow-hidden py-8 motion-reduce:overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
        role="region"
        aria-label="Campus photos"
      >
        <ul
          className="marquee-track gap-4 py-7"
          style={{ ["--marquee-duration" as string]: `${photos.length * SECONDS_PER_PHOTO}s` }}
        >
          {photos.map((photo, i) => (
            <li key={photo.id} className="flex shrink-0">
              <StripPhotoCard photo={photo} raised={i % 2 === 0} />
            </li>
          ))}
          {/* Second copy for the seamless loop; hidden from screen readers and keyboard */}
          {photos.map((photo, i) => (
            <li key={`${photo.id}-copy`} aria-hidden="true" className="flex shrink-0 motion-reduce:hidden">
              <StripPhotoCard photo={photo} raised={(photos.length + i) % 2 === 0} decorative />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
