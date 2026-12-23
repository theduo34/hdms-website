import { HouseSystem } from "@/features/about-us/house-system"

/** The four houses in detail (the same switcher as on Our Story). */
export function HouseTabsSection() {
  return (
    <section aria-label="The four houses" className="site-container pb-14 md:pb-20">
      <HouseSystem />
    </section>
  )
}
