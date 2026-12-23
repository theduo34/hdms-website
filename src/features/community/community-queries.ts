import { cache } from 'react'
import { createPublicClient } from '@/lib/supabase/public'
import type { TestimonialItem } from '@/features/home/cards/parent-voice-card'

/** All active parent testimonials (Admin → Testimonials), in the admin's order. Fails soft to an empty list. */
export const getAllTestimonials = cache(async (): Promise<TestimonialItem[]> => {
    const { data, error } = await createPublicClient()
        .from('parent_testimonials')
        .select('id, parent_name, child_year, quote, asset:media_assets(id, storage_path, alt)')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
    if (error) {
        console.error('testimonials:', error.message)
        return []
    }
    return (data ?? []) as unknown as TestimonialItem[]
})
