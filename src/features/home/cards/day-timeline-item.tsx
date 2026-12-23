import Image from "next/image"
import { AnimateInView } from "@/components/shared/animate-in-view"
import type { DayMoment } from "@/features/home/day-at-hdm"

/** One stop on the school-day timeline: a time marker on the rail, then the moment itself. */
export function DayTimelineItem({ moment }: { moment: DayMoment }) {
  return (
    <li className="relative grid grid-cols-[4.5rem_1fr] gap-4 pb-10 last:pb-0 md:grid-cols-[6rem_1fr] md:gap-8">
      <div className="relative z-10 flex justify-end">
        <time className="inline-flex h-8 items-center whitespace-nowrap rounded-full bg-accent px-3 text-[11px] font-bold tracking-wider text-accent-foreground md:text-xs">
          {moment.time}
        </time>
      </div>

      <AnimateInView yOffset={12} duration={0.6} once className="flex flex-col gap-3 pt-1">
        <h3 className="font-heading text-xl font-semibold leading-tight tracking-tight text-foreground md:text-2xl">
          {moment.label}
        </h3>
        <p className="max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base">{moment.desc}</p>
        {moment.image && (
          <div className="relative mt-2 aspect-[16/9] w-full max-w-xl overflow-hidden rounded-2xl">
            <Image
              src={moment.image.src}
              alt={moment.image.alt}
              fill
              sizes="(max-width: 768px) 80vw, 576px"
              className="object-cover"
            />
          </div>
        )}
      </AnimateInView>
    </li>
  )
}
