import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

export const metadata: Metadata = pageMetadata("/calender", {
    title: "School Calendar",
    description: "View the HDM Heaven's Dew Montessori school calendar. Stay on top of term dates, holidays, events, and important academic dates for the school year in Koforidua, Ghana.",
    alternates: { canonical: "/calender" },
    openGraph: {
        title: "School Calendar",
        description: "Never miss an important date. Browse the full HDM Heaven's Dew Montessori school calendar - term dates, holidays, and key events all in one place.",
        url: "https://www.hdm.edu.gh/calender",
    },
    twitter: {
        title: "School Calendar",
        description: "Never miss an important date. Browse the full HDM Heaven's Dew Montessori school calendar - term dates, holidays, and key events all in one place.",
    },
})

import { CalenderPage } from "@/components/pages/calender/calender-page";
import { getCalendarData } from "@/features/calender/calender-queries";

// Rebuilt every 5 minutes, and at once when calendar events change in the admin
export const revalidate = 300

export default async function Calender() {
    const data = await getCalendarData()
    return <CalenderPage data={data} />
}