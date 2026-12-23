import { pageMetadata } from "@/lib/metadata"
import {Metadata} from "next";

export const metadata: Metadata = pageMetadata("/admissions/apply", {
    title: "Apply for Admission",
    description: "Start your child's Montessori journey today. Apply for admissions to HDM Heaven's Dew Montessori in Koforidua, Ghana - from Little Angels to Year 7.",
    alternates: { canonical: "/admissions/apply" },
    openGraph: {
        title: "Apply for Admission",
        description: "Ready to enrol? Submit an application and take the first step toward a world-class Montessori education for your child in Koforidua, Ghana.",
        url: "https://www.hdm.edu.gh/admissions/apply",
    },
    twitter: {
        title: "Apply for Admission",
        description: "Ready to enrol? Submit an application and take the first step toward a world-class Montessori education for your child in Koforidua, Ghana.",
    },
})

import { ApplyPage } from "@/components/pages/admissions/apply-page";
import { getSchoolYear } from "@/lib/academic-year";

// The academic year comes from the term dates in the admin; refreshed with the calendar
export const revalidate = 300

export default async function Apply() {
    const { label } = await getSchoolYear()
    return <ApplyPage yearLabel={label} />
}
