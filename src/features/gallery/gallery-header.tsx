import { PageHeader } from '@/components/shared/page-header'
import { GalleryTabs } from './gallery-tabs'
import { type MainCategory } from './gallery'
import { type GalleryCounts } from './gallery-api'

interface Props {
    activeMain: MainCategory
    onMainChange: (id: MainCategory) => void
    counts: GalleryCounts
}

/** The shared page banner on its own, then the Photos / Videos / Events tabs below it. */
export function GalleryHeader({ activeMain, onMainChange, counts }: Props) {
    return (
        <>
            <PageHeader
                iconName="images"
                label="School Life in Pictures"
                headingLine1="Our"
                headingLine2="Gallery."
                watermark="Gallery"
                singleLine
                description="A window into everyday life at HDM Heaven's Dew Montessori: classrooms, celebrations, campus moments, and the faces of our thriving community."
            />
            <div className="site-container pt-6 md:pt-8">
                <GalleryTabs activeMain={activeMain} onMainChange={onMainChange} counts={counts} />
            </div>
        </>
    )
}
