import { SectionHead } from "@/components/shared/section-head"
import { FacilityGrid } from "./facility-grid"
import type { FacilityItem } from "./campus-life"

export function LearningSpacesSection({ items }: { items: FacilityItem[] }) {
  if (items.length === 0) return null
  return (
    <section id="learning" aria-labelledby="learning-heading" className="site-container page-section">
      <SectionHead id="learning-heading" label="Learning Environments" title={<>Spaces Built for <span className="text-secondary">Discovery.</span></>} />
      <FacilityGrid items={items} />
    </section>
  )
}
