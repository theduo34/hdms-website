import { pageMetadata } from "@/lib/metadata"
import {Metadata} from "next";

export const metadata: Metadata = pageMetadata("/admissions/visit-campus", {
    title: "Visit Our Campus",
    description: "See HDM Heaven's Dew Montessori for yourself. Schedule a campus visit and experience our nurturing learning environment in Koforidua, Ghana firsthand.",
    alternates: { canonical: "/admissions/visit-campus" },
    openGraph: {
        title: "Visit Our Campus",
        description: "Words can only say so much. Come visit our campus in Koforidua and see why families across the Eastern Region choose HDM Heaven's Dew Montessori.",
        url: "https://www.hdm.edu.gh/admissions/visit-campus",
    },
    twitter: {
        title: "Visit Our Campus",
        description: "Words can only say so much. Come visit our campus in Koforidua and see why families across the Eastern Region choose HDM Heaven's Dew Montessori.",
    },
})

import { VisitCampusPage } from "@/components/pages/admissions/visit-campus-page";
import { getNextOpenDay } from "@/features/admissions/admissions-queries";

// Rebuilt every 5 minutes (and at once when the calendar is edited in the admin), so the Open Day date stays current
export const revalidate = 300

export default async function VisitCampus() {
    const openDay = await getNextOpenDay()
    return <VisitCampusPage openDay={openDay} />
}