import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { PageHeader } from '@/components/shared/page-header'
import { AdmissionsLayout } from '@/features/admissions/admissions-layout'
import { FeesSection } from '@/features/admissions/AdmissionsSections'

export function TuitionPage() {
    return (
        <main className="min-h-screen w-full">
            <SmoothScroll>
                <PageHeader
                    iconName="banknote"
                    label="Admissions - Fees"
                    headingLine1="Transparent"
                    headingLine2="Fee Structure."
                    description="We believe in complete transparency when it comes to the cost of your child's education. Below you'll find our full fee schedule for the 2025/2026 academic year."
                    watermark="Tuition"
                />
                <AdmissionsLayout>
                    <FeesSection />
                </AdmissionsLayout>
            </SmoothScroll>
        </main>
    )
}
