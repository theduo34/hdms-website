import { AnimateInView } from '@/components/shared/animate-in-view'
import { SectionTag } from '@/components/shared/section-tag'
import { AnnouncementsCard } from './announcements-card'
import { TermDatesCard } from './term-dates-card'
import type { Announcement, TermRow, TermSpotlight } from './news'

interface Props {
    termDates: TermRow[]
    spotlight: TermSpotlight | null
    announcements: Announcement[]
    academicYear: string | null
}

/** School Life: term dates (built around today) and the latest announcements, side by side on a grey band. */
export function NewsInfoSection({ termDates, spotlight, announcements, academicYear }: Props) {
    return (
        <section aria-labelledby="school-life-heading" className="page-section bg-muted">
            <div className="site-container">
                <AnimateInView yOffset={20} duration={0.7} once className="section-head">
                    <SectionTag label="School Life" />
                    <h2 id="school-life-heading" className="section-title">
                        Academic Year{academicYear && <> <span className="text-secondary">{academicYear}</span></>}
                    </h2>
                </AnimateInView>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <AnimateInView yOffset={24} duration={0.8} delay={0.05} once className="h-full">
                        <TermDatesCard termDates={termDates} spotlight={spotlight} />
                    </AnimateInView>
                    <AnimateInView yOffset={24} duration={0.8} delay={0.12} once className="h-full">
                        <AnnouncementsCard announcements={announcements} />
                    </AnimateInView>
                </div>
            </div>
        </section>
    )
}
