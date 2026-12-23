import type { ReactNode } from 'react'
import AdmissionsSideNav from './AdmissionsSideNav'

/**
 * Admissions content frame: the "On this page" menu on the left (laptops), the sections on the right,
 * separated by thin lines. Edges line up with the header (site-container).
 */
export function AdmissionsLayout({ sections, children }: { sections?: { id: string; label: string }[]; children: ReactNode }) {
    return (
        <div className={sections ? 'site-container grid grid-cols-1 items-start gap-10 md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16' : 'site-container'}>
            {sections && <AdmissionsSideNav sections={sections} />}
            <div className="min-w-0 divide-y divide-border [&>section]:scroll-mt-28 [&>section]:py-12 md:[&>section]:py-16">{children}</div>
        </div>
    )
}
