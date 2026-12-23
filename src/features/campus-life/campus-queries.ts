import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'
import { getMediaUrl } from '@/lib/media'
import { learningSpaces, outdoorSpaces, supportSpaces, type FacilityItem } from './campus-life'

export type FacilitySection = 'learning' | 'outdoor' | 'support'

const FALLBACK: Record<FacilitySection, FacilityItem[]> = { learning: learningSpaces, outdoor: outdoorSpaces, support: supportSpaces }

type Row = { id: string; section: string; name: string; description: string; asset: { storage_path?: string; alt?: string } | { storage_path?: string; alt?: string }[] | null }

/** Active campus facilities grouped by section (Admin → Campus). Falls back to the built-in text if the query fails. */
export const getFacilities = cache(async (): Promise<Record<FacilitySection, FacilityItem[]>> => {
    const { data, error } = await createPublicClient()
        .from('campus_facilities')
        .select('id, section, name, description, asset:media_assets(storage_path, alt)')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })

    if (error || !data?.length) {
        if (error) console.error('campus facilities:', error.message)
        return FALLBACK
    }

    const grouped: Record<FacilitySection, FacilityItem[]> = { learning: [], outdoor: [], support: [] }
    for (const row of data as unknown as Row[]) {
        const asset = Array.isArray(row.asset) ? row.asset[0] : row.asset
        if (row.section in grouped) {
            grouped[row.section as FacilitySection].push({
                id: row.id,
                name: row.name,
                description: row.description,
                image: asset?.storage_path ? getMediaUrl(asset.storage_path) : '',
                alt: asset?.alt ?? row.name,
            })
        }
    }
    return grouped
})
