import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { PageHeader } from "@/components/shared/page-header";
import { AboutSideNav } from "@/features/about-us/about-side-nav";
import { OurStory } from "@/features/about-us/our-story";
import { OurTeam } from "@/features/about-us/our-team";
import { VisionMission } from "@/features/about-us/vision-mission";
import { WhyMontessori } from "@/features/about-us/why-montessori";
import { OurPhilosophy } from "@/features/about-us/our-philosophy";
import { OurHistory } from "@/features/about-us/our-history";
import { HouseSystem } from "@/features/about-us/house-system";
import { AnthemPledge } from "@/features/about-us/anthem-pledge";

export function AboutUsPage() {
    return (
        <main className="flex flex-col w-full min-h-screen bg-background">
            <PageHeader
                iconName="info"
                label="About Us"
                headingLine1="Who We"
                headingLine2="Are."
                singleLine
                watermark="About"
                description="HDM Heaven's Dew Montessori is a nurturing learning community in Koforidua, Ghana, dedicated to raising independent, curious, and confident children through the Montessori philosophy."
            />
            <SmoothScroll>
                {/* Same side spacing as the navbar; the "On this page" list appears beside the content from laptop width */}
                <div className="site-container grid grid-cols-1 items-start lg:grid-cols-[220px_1fr] lg:gap-12">
                    <AboutSideNav />
                    <div className="min-w-0">
                        {/* Same order as sideNavSections in about.ts */}
                        <OurStory />
                        <OurHistory />
                        <VisionMission />
                        <OurPhilosophy />
                        <WhyMontessori />
                        <OurTeam />
                        <HouseSystem />
                        <AnthemPledge />
                    </div>
                </div>
            </SmoothScroll>
        </main>
    )
}
