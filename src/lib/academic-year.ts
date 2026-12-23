import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'
import { getAcademicYear } from '@/lib/utils'

export interface SchoolYear {
    /** "2026", or "2026 / 2027" when the terms cross a new year */
    years: string
    /** "Academic Year 2026 / 2027" */
    label: string
}

/** Year span of a list of terms (first start → last end). */
export function yearsFromTerms(terms: { start_date: string; end_date: string }[]): string | null {
    if (!terms.length) return null
    const first = terms[0].start_date.slice(0, 4)
    const last = terms[terms.length - 1].end_date.slice(0, 4)
    return first === last ? first : `${first} / ${last}`
}

/**
 * The school year shown on the site, taken from the term dates the school sets in Admin → Calendar,
 * so every page agrees with the published terms. Falls back to the date (September start) only when
 * no terms are set.
 */
export const getSchoolYear = cache(async (): Promise<SchoolYear> => {
    const { data, error } = await createPublicClient()
        .from('academic_terms')
        .select('start_date, end_date')
        .order('start_date', { ascending: true })
    if (error) console.error('school year:', error.message)

    const years = yearsFromTerms((data ?? []) as { start_date: string; end_date: string }[])
    if (years) return { years, label: `Academic Year ${years}` }

    const { label } = getAcademicYear()
    return { years: label.replace('Academic Year ', ''), label }
})
