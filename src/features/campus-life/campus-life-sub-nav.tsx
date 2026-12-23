import { SectionSubNav } from "@/components/shared/section-sub-nav"

const items = [
  { label: "Sports & Clubs", href: "/campus-life/sports-and-clubs" },
  { label: "Facilities", href: "/campus-life/facilities" },
  { label: "Wellbeing", href: "/campus-life/wellbeing" },
  { label: "House System", href: "/campus-life/house-system" },
]

export function CampusLifeSubNav() {
  return <SectionSubNav items={items} label="Campus Life navigation" />
}
