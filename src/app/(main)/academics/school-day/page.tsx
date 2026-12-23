import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/academics/school-day", {
  title: "School Day",
  description: "Discover what a typical day looks like at HDM Heaven's Dew Montessori - from morning assembly and the three-hour work cycle to specialist lessons and afternoon dismissal.",
  alternates: { canonical: "/academics/school-day" },
  openGraph: {
    title: "School Day",
    description: "A window into daily life at HDM. See how the Montessori work cycle, meals, and enrichment activities shape every day at our school in Koforidua, Ghana.",
    url: "https://www.hdm.edu.gh/academics/school-day",
  },
  twitter: {
    title: "School Day",
    description: "A window into daily life at HDM. See how the Montessori work cycle, meals, and enrichment activities shape every day at our school in Koforidua, Ghana.",
  },
})

import { SchoolDayPage } from "@/components/pages/academics/school-day-page"

export default function SchoolDay() {
  return <SchoolDayPage />
}
