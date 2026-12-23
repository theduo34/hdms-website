import { SmoothScroll } from '@/components/layout/smooth-scroll'
import { PageHeader } from '@/components/shared/page-header'
import { CampusLifeSubNav } from '@/features/campus-life/campus-life-sub-nav'
import { LearningSpacesSection } from '@/features/campus-life/learning-spaces-section'
import { OutdoorSection } from '@/features/campus-life/outdoor-section'
import { SupportSection } from '@/features/campus-life/support-section'
import type { FacilitySection } from '@/features/campus-life/campus-queries'
import type { FacilityItem } from '@/features/campus-life/campus-life'

export function FacilitiesPage({ facilities }: { facilities: Record<FacilitySection, FacilityItem[]> }) {
    return (
        <main className="w-full min-h-screen">
            <SmoothScroll>
                <PageHeader
                    iconName="building2"
                    label="Campus Life"
                    headingLine1="Our Campus &"
                    headingLine2="Facilities."
                    watermark="Campus"
                    description="Our campus is designed with children in mind — spaces that are beautiful, purposeful, and safe. Every environment at HDM invites curiosity, supports independence, and makes children feel right at home."
                />
                <CampusLifeSubNav />
                <LearningSpacesSection items={facilities.learning} />
                <OutdoorSection items={facilities.outdoor} />
                <SupportSection items={facilities.support} />
            </SmoothScroll>
        </main>
    )
}
