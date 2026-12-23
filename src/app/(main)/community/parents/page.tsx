import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/community/parents", {
  title: "Parents & Families",
  description: "Learn how HDM Heaven's Dew Montessori partners with parents and families - through the PTA, open mornings, parent evenings, and countless ways to get involved in Koforidua, Ghana.",
  alternates: { canonical: "/community/parents" },
  openGraph: {
    title: "Parents & Families",
    description: "At HDM, parents are partners. Discover how we work together with families to give every child the best possible start in Koforidua, Ghana.",
    url: "https://www.hdm.edu.gh/community/parents",
  },
  twitter: {
    title: "Parents & Families",
    description: "At HDM, parents are partners. Discover how we work together with families to give every child the best possible start in Koforidua, Ghana.",
  },
})

import { ParentsPage } from "@/components/pages/community/parents-page"
import { getAllTestimonials } from "@/features/community/community-queries"

// Testimonials come from the admin; rebuilt every 5 minutes
export const revalidate = 300

export default async function Parents() {
  const testimonials = await getAllTestimonials()
  return <ParentsPage testimonials={testimonials} />
}
