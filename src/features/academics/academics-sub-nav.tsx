import { SectionSubNav } from "@/components/shared/section-sub-nav"

const items = [
  { label: "Programmes", href: "/programmes" },
  { label: "The School Day", href: "/academics/school-day" },
  { label: "School Calendar", href: "/calender" },
]

export function AcademicsSubNav() {
  return <SectionSubNav items={items} label="Academics navigation" />
}
