"use client"

import { CarouselButton } from "@/components/shared/carousel-button"
import { useCarousel } from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

/**
 * The site's original round "<" / ">" carousel buttons, wired to the surrounding <Carousel>.
 * `buttonClassName` matches the old per-section styling (e.g. navy fill on light sections).
 */
export function CarouselArrows({
  label,
  className,
  buttonClassName,
}: {
  label: string
  className?: string
  buttonClassName?: string
}) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel()

  return (
    <div className={cn("flex justify-center gap-4", className)}>
      <CarouselButton onClick={scrollPrev} disabled={!canScrollPrev} label={`Previous ${label}`} className={buttonClassName}>
        &lt;
      </CarouselButton>
      <CarouselButton onClick={scrollNext} disabled={!canScrollNext} label={`Next ${label}`} className={buttonClassName}>
        &gt;
      </CarouselButton>
    </div>
  )
}
