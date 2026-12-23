import Image from "next/image"
import { SectionTag } from "@/components/shared/section-tag"
import type { Programme } from "@/features/programmes"
import { ProgrammeStatsBar } from "./programme-stats-bar"

/** Programme introduction: label, title and description beside a school photo, then the key facts. */
export function ProgrammeDetailSection({ programme }: { programme: Programme }) {
  return (
    <section aria-labelledby={`${programme.id}-heading`} className="pt-10 md:pt-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionTag label={programme.sectionLabel} />
          <h2 id={`${programme.id}-heading`} className="section-title whitespace-pre-line">
            {programme.heading}
          </h2>
          <p className="mt-6 max-w-[60ch] text-[1.02rem] leading-[1.8] text-foreground/75">{programme.description}</p>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-muted">
          <Image
            src={programme.image}
            alt={programme.imageAlt}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </div>
      </div>
      <ProgrammeStatsBar stats={programme.stats} />
    </section>
  )
}
