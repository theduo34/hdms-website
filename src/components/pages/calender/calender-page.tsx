import { Suspense } from "react"
import { SmoothScroll } from "@/components/layout/smooth-scroll"
import { AcademicsSubNav } from "@/features/academics/academics-sub-nav"
import CalenderClient from "@/features/calender/calender-client"
import { CalenderHeader } from "@/features/calender/calender-header"
import type { CalendarData } from "@/features/calender/calender-queries"

export function CalenderPage({ data }: { data: CalendarData }) {
    return (
        <main className="min-h-screen w-full">
            <SmoothScroll>
                <CalenderHeader label={data.schoolYear.label} years={data.schoolYear.years} />
                <AcademicsSubNav />
                <Suspense>
                    <CalenderClient data={data} />
                </Suspense>
            </SmoothScroll>
        </main>
    )
}
