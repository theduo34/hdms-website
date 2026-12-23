import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/campus-life/facilities", {
  title: "Campus Facilities",
  description: "Tour the campus facilities at HDM Heaven's Dew Montessori - Montessori classrooms, library, ICT lab, playground, sports field, dining hall, and medical room in Koforidua.",
  alternates: { canonical: "/campus-life/facilities" },
  openGraph: {
    title: "Campus Facilities",
    description: "Explore the spaces that make HDM special - from our prepared Montessori environments to outdoor play areas and support facilities in Koforidua, Ghana.",
    url: "https://www.hdm.edu.gh/campus-life/facilities",
  },
  twitter: {
    title: "Campus Facilities",
    description: "Explore the spaces that make HDM special - from our prepared Montessori environments to outdoor play areas and support facilities in Koforidua, Ghana.",
  },
})

import { FacilitiesPage } from "@/components/pages/campus-life/facilities-page"
import { getFacilities } from "@/features/campus-life/campus-queries"

// Rebuilt every 5 minutes, and at once when facilities change in the admin
export const revalidate = 300

export default async function Facilities() {
  const facilities = await getFacilities()
  return <FacilitiesPage facilities={facilities} />
}
