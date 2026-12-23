import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { PageHeader } from '@/components/shared/page-header'
import { AcademicsSubNav } from '@/features/academics/academics-sub-nav'
import { DayScheduleSection } from '@/features/academics/day-schedule-section'
import { WorkCycleSection } from '@/features/academics/work-cycle-section'
import { MealsSection } from '@/features/academics/meals-section'

export function SchoolDayPage() {
  return (
    <main className="w-full min-h-screen">
      <SmoothScroll>
        <PageHeader
          iconName="sun"
          label="Academics"
          headingLine1="A Day at"
          headingLine2="Heaven's Dew."
          watermark="Day"
          description="From morning assembly to afternoon dismissal, every hour of the HDM school day is purposefully designed around the Montessori method - giving children the time, space, and freedom to truly flourish."
        />
        <AcademicsSubNav />
        <DayScheduleSection />
        <WorkCycleSection />
        <MealsSection />
      </SmoothScroll>
    </main>
  )
}
