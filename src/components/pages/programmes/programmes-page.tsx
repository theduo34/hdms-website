import { SmoothScroll } from "@/components/layout/smooth-scroll"
import { AcademicsSubNav } from "@/features/academics/academics-sub-nav"
import { programmes } from "@/features/programmes"
import { ProgrammesHeroSection } from "@/features/programmes/sections/programmes-hero-section"
import { ProgrammePanel } from "@/features/programmes/sections/programme-panel"
import { ProgrammeTabs } from "@/features/programmes/sections/programme-tabs"

export function ProgrammesPage() {
    return (
        <main className="min-h-screen w-full">
            <SmoothScroll>
                <ProgrammesHeroSection />
                <AcademicsSubNav />
                <ProgrammeTabs
                    tabs={programmes.map((p) => ({ id: p.id, label: p.tabLabel }))}
                    panels={programmes.map((p) => <ProgrammePanel key={p.id} programme={p} />)}
                />
            </SmoothScroll>
        </main>
    )
}
