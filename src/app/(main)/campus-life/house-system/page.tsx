import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/campus-life/house-system", {
  title: "House System",
  description: "Discover the four houses at HDM Heaven's Dew Montessori - Red, Yellow, Green, and Blue. Each house builds belonging, healthy competition, and lifelong friendships in Koforidua, Ghana.",
  alternates: { canonical: "/campus-life/house-system" },
  openGraph: {
    title: "House System",
    description: "Four houses. One family. Learn how the HDM house system creates belonging, community, and competitive spirit for every child in Koforidua, Ghana.",
    url: "https://www.hdm.edu.gh/campus-life/house-system",
  },
  twitter: {
    title: "House System",
    description: "Four houses. One family. Learn how the HDM house system creates belonging, community, and competitive spirit for every child in Koforidua, Ghana.",
  },
})

import { HouseSystemPage } from "@/components/pages/campus-life/house-system-page"

export default function HouseSystem() {
  return <HouseSystemPage />
}
