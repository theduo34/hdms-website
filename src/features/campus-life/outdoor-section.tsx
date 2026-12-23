import { SectionHead } from "@/components/shared/section-head"
import { FacilityGrid } from "./facility-grid"
import type { FacilityItem } from "./campus-life"

export function OutdoorSection({ items }: { items: FacilityItem[] }) {
  if (items.length === 0) return null
  return (
    <section id="outdoor" aria-labelledby="outdoor-heading" className="site-container page-section">
      <SectionHead id="outdoor-heading" label="Outdoor and Sports Facilities" title={<>Open Air. <span className="text-secondary">Open Minds.</span></>} />
      <FacilityGrid items={items} />
    </section>
  )
}
