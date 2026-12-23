import { SectionHead } from "@/components/shared/section-head"
import { FacilityGrid } from "./facility-grid"
import type { FacilityItem } from "./campus-life"

export function SupportSection({ items }: { items: FacilityItem[] }) {
  if (items.length === 0) return null
  return (
    <section id="support" aria-labelledby="support-heading" className="site-container page-section">
      <SectionHead id="support-heading" label="Support Facilities" title={<>Where Every Need <span className="text-secondary">is Met.</span></>} />
      <FacilityGrid items={items} />
    </section>
  )
}
