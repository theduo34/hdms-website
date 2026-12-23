import { SectionSubNav } from "@/components/shared/section-sub-nav"

const items = [
  { label: "Parents & Families", href: "/community/parents" },
  { label: "Service & Outreach", href: "/community/service" },
  { label: "Events", href: "/calender?filter=event" },
]

export function CommunitySubNav() {
  return <SectionSubNav items={items} label="Community navigation" />
}
