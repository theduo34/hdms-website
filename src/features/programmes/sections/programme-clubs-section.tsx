import { SectionHead } from "@/components/shared/section-head"
import { ClubLists } from "@/features/programmes/club-lists"

/** After School clubs on the Programmes page. */
export function ProgrammeClubsSection() {
  return (
    <section aria-labelledby="clubs-heading" className="pt-14 md:pt-20">
      <SectionHead id="clubs-heading" label="Club Activities" title={<>Club <span className="text-secondary">Activities</span></>} />
      <ClubLists />
    </section>
  )
}
