import { PageHeader } from '@/components/shared/page-header'

export function CalenderHeader({ label, years }: { label: string; years: string }) {

    return (
        <PageHeader
            iconName="calendardays"
            label={label}
            headingLine1="School"
            headingLine2="Calendar."
            watermark={years.split(' / ').pop() ?? years}
            description="Stay on top of term dates, school events, examinations, and holidays across the full academic year."
        />
    )
}
