import { YouTubeEmbed } from "@next/third-parties/google"
import { AnimateInView } from "@/components/shared/animate-in-view"
import { SectionLabel } from "@/components/shared/section-label"

const FILM_ID = "r97tWyMyJDk"

export function StudentExperienceSection() {
    return (
        <section id="student-experience" aria-labelledby="student-experience-heading" className="section bg-background">
            <AnimateInView yOffset={20} duration={0.6} once className="flex flex-col items-center text-center">
                <SectionLabel label="LIFE ON & OFF CAMPUS" textColor="var(--color-foreground)" />
                <h2
                    id="student-experience-heading"
                    className="section-title mb-8 mt-10"
                >
                    THE STUDENT EXPERIENCE
                </h2>
            </AnimateInView>

            {/* Lightweight preview: the full YouTube player only loads when the visitor presses play */}
            <AnimateInView yOffset={30} duration={0.7} delay={0.15} once className="mx-auto w-full overflow-hidden rounded-2xl bg-accent md:w-[60%]">
                <YouTubeEmbed
                    videoid={FILM_ID}
                    playlabel="Play: The Student Experience at HDM Heaven's Dew Montessori"
                    params="rel=0"
                    style="max-width: 100%;"
                />
            </AnimateInView>
        </section>
    )
}
