import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { PageHeader } from '@/components/shared/page-header'
import { AdmissionsLayout } from '@/features/admissions/admissions-layout'
import { OpenDaySection, ContactAdmissions } from '@/features/admissions/AdmissionsSections'
import { visitSideNavSections } from '@/features/admissions/admissions'

export function VisitCampusPage() {
    return (
        <main className="min-h-screen w-full">
            <SmoothScroll>
                <PageHeader
                    iconName="mappin"
                    label="Admissions - Visit"
                    headingLine1="Visit Our"
                    headingLine2="Campus."
                    description="Experience HDM Heaven's Dew Montessori first-hand. Come and see our classrooms, meet our teachers, and discover why families across the Eastern Region trust us with their children's education."
                    watermark="Visit"
                />
                <AdmissionsLayout sections={visitSideNavSections}>
                    <OpenDaySection />
                    <ContactAdmissions />
                </AdmissionsLayout>
            </SmoothScroll>
        </main>
    )
}
