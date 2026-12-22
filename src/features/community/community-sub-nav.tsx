import { SectionSubNav } from "@/components/shared/section-sub-nav"

const items = [
  { label: "Parents & Families", href: "/community/parents" },
  { label: "Service & Outreach", href: "/community/service" },
  { label: "News & Announcements", href: "/news-&-announcements" },
]

export function CommunitySubNav() {
  return <SectionSubNav items={items} label="Community navigation" />
}
