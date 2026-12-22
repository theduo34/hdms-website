import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { PageHeader } from '@/components/shared/page-header'
import { AdmissionsLayout } from '@/features/admissions/admissions-layout'
import HowToApply from '@/features/admissions/HowToApply'
import Requirements from '@/features/admissions/Requirements'
import ApplyNow from '@/features/admissions/ApplyNow'
import { FAQsSection } from '@/features/admissions/AdmissionsSections'
import { applySideNavSections } from '@/features/admissions/admissions'
import { getAcademicYear } from '@/lib/utils'

export function ApplyPage() {
    const { label } = getAcademicYear()
    return (
        <main className="min-h-screen w-full">
            <SmoothScroll>
                <PageHeader
                    iconName="clipboard"
                    label={label}
                    headingLine1="Begin Your Child's"
                    headingLine2="Application."
                    description="Joining Heaven's Dew Montessori School is the first step towards giving your child an education that truly sees, understands, and nurtures them. We're delighted you're considering us."
                    watermark="Apply Now"
                />
                <AdmissionsLayout sections={applySideNavSections}>
                    <HowToApply />
                    <Requirements />
                    <ApplyNow />
                    <FAQsSection />
                </AdmissionsLayout>
            </SmoothScroll>
        </main>
    )
}
