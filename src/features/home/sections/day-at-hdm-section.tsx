import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionLabel } from "@/components/shared/section-label"
import { DayTimelineItem } from "@/features/home/cards/day-timeline-item"
import { dayAtHdmIntro, dayMoments } from "@/features/home/day-at-hdm"

export function DayAtHdmSection() {
  return (
    <section id="a-day-at-hdm" aria-labelledby="day-at-hdm-heading" className="section bg-muted/35">
      <div className="section-inner grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        {/* Intro stays in view while the day scrolls past on large screens */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <AnimateInView yOffset={10} once className="flex flex-col items-start gap-6">
            <SectionLabel label={dayAtHdmIntro.label} textColor="var(--color-foreground)" className="items-start" />
            <h2 id="day-at-hdm-heading" className="section-title mt-4 uppercase">
              {dayAtHdmIntro.heading}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-foreground/70">{dayAtHdmIntro.body}</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/70">{dayAtHdmIntro.stages}</p>
            <Link
              href={dayAtHdmIntro.cta.href}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground underline underline-offset-4 hover:text-foreground/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {dayAtHdmIntro.cta.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </AnimateInView>
        </div>

        <div className="relative">
          {/* The rail, running behind the time markers */}
          <span aria-hidden="true" className="absolute bottom-4 left-[calc(4.5rem-1px)] top-4 w-0.5 rounded-full bg-secondary md:left-[calc(6rem-1px)]" />
          <ol className="relative" aria-label="A typical school day">
            {dayMoments.map((moment) => (
              <DayTimelineItem key={moment.time} moment={moment} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
