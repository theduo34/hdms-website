import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/campus-life/sports-and-clubs", {
  title: "Sports & Clubs",
  description: "Explore the sports programme and after-school clubs at HDM Heaven's Dew Montessori - from football and athletics to robotics, drama, and Taekwondo in Koforidua, Ghana.",
  alternates: { canonical: "/campus-life/sports-and-clubs" },
  openGraph: {
    title: "Sports & Clubs",
    description: "From the football pitch to the art room, discover how HDM nurtures well-rounded, active, and confident children through sports and enrichment clubs.",
    url: "https://www.hdm.edu.gh/campus-life/sports-and-clubs",
  },
  twitter: {
    title: "Sports & Clubs",
    description: "From the football pitch to the art room, discover how HDM nurtures well-rounded, active, and confident children through sports and enrichment clubs.",
  },
})

import { SportsPage } from "@/components/pages/campus-life/sports-page"

export default function SportsAndClubs() {
  return <SportsPage />
}
