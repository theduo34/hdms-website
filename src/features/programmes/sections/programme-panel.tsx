import type { Programme } from "@/features/programmes"
import { ProgrammeDetailSection } from "./programme-detail-section"
import { ProgrammeCurriculumSection } from "./programme-curriculum-section"
import { ProgrammeClassesSection } from "./programme-classes-section"
import { ProgrammeClubsSection } from "./programme-clubs-section"
import { ProgrammeCtaSection } from "./programme-cta-section"

/** Everything about one programme. Rendered on the server; the tabs only show or hide it. */
export function ProgrammePanel({ programme, years }: { programme: Programme; years: string }) {
  return (
    <div className="site-container flex flex-col pb-14 md:pb-20 [&>section:last-child]:mt-14 md:[&>section:last-child]:mt-20">
      <ProgrammeDetailSection programme={programme} />
      <ProgrammeCurriculumSection programme={programme} />
      <ProgrammeClassesSection programme={programme} />
      {programme.id === "after-school" && <ProgrammeClubsSection />}
      <ProgrammeCtaSection programme={programme} years={years} />
    </div>
  )
}
