import {Metadata} from "next";

export const metadata: Metadata = {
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
}

// Rebuilt daily so the academic year in the banner stays current
export const revalidate = 86400

import { ApplyPage } from "@/components/pages/admissions/apply-page";

export default function Apply() {
    return <ApplyPage />
}