import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { HeroSection } from "@/features/home/sections/hero-section";
import { HdmExperienceSection } from "@/features/home/sections/hdm-experience-section";
import { DayAtHdmSection } from "@/features/home/sections/day-at-hdm-section";
import { ParentVoicesSection } from "@/features/home/sections/parent-voices-section";
import { StudentExperienceSection } from "@/features/home/sections/student-experience-section";
import { EventsSection } from "@/features/home/sections/event-section";
import { FaqSection } from "@/features/home/sections/faq-section";
import { NextStepSection } from "@/features/home/sections/next-steps-section";
import type { HomeData } from "@/features/home/home-queries";

export function HomePage({ data }: { data: HomeData }) {
    return (
        <main className="w-full min-h-screen bg-background text-foreground font-sans">
            <SmoothScroll>
                <div className="flex w-full flex-col bg-background">
                    <HeroSection news={data.news} photos={data.photos} />
                    <HdmExperienceSection />
                    <DayAtHdmSection />
                    <ParentVoicesSection voices={data.testimonials} />
                    <StudentExperienceSection />
                    <EventsSection events={data.events} />
                    <FaqSection />
                    <NextStepSection />
                </div>
            </SmoothScroll>
        </main>
    )
}
