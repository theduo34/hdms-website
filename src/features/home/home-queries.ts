import type { SupabaseClient } from '@supabase/supabase-js'
import { createPublicClient } from '@/lib/supabase/public'
import { getMediaUrl } from '@/lib/media'
import type { CalendarEvent, EventCategory } from '@/features/calender/calender'
import type { TestimonialItem } from '@/features/home/cards/parent-voice-card'
import type { Database } from '@/lib/supabase/types'

type CalendarRow = Database['public']['Tables']['calendar_events']['Row']

export interface HomeNewsPost {
  id: string
  slug: string
  headline: string
  excerpt: string
  published_at: string
}

export interface StripPhoto {
  id: string
  src: string
  alt: string
  caption: string
}

export interface HomeData {
  news: HomeNewsPost[]
  events: CalendarEvent[]
  testimonials: TestimonialItem[]
  photos: StripPhoto[]
}

/** Days of events the home calendar loads, starting today. */
/** Calendar window: a full school year back (so past activities can be browsed) and four months ahead. */
const EVENT_PAST_DAYS = 365
const EVENT_WINDOW_DAYS = 120

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10)
}

async function getLatestNews(): Promise<HomeNewsPost[]> {
  const { data, error } = await createPublicClient()
    .from('news_posts')
    .select('id, slug, headline, excerpt, published_at')
    .order('published_at', { ascending: false })
    .limit(8)
  if (error) throw error
  return data ?? []
}

async function getCalendarEvents(): Promise<CalendarEvent[]> {
  const today = new Date()
  const until = new Date(today)
  until.setDate(until.getDate() + EVENT_WINDOW_DAYS)
  const from = new Date(today)
  from.setDate(from.getDate() - EVENT_PAST_DAYS)

  // An event that started before today but is still running (end_date >= today) counts as upcoming.
  const { data, error } = await createPublicClient()
    .from('calendar_events')
    .select('id, title, date, end_date, time, end_time, location, category, category_label, description, is_all_day, is_highlight')
    .or(`date.gte.${isoDate(from)},end_date.gte.${isoDate(from)}`)
    .lte('date', isoDate(until))
    .order('date', { ascending: true })
    .limit(300)
  if (error) throw error

  return ((data ?? []) as unknown as CalendarRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    date: row.date,
    endDate: row.end_date ?? undefined,
    time: row.time ?? undefined,
    endTime: row.end_time ?? undefined,
    location: row.location ?? undefined,
    category: row.category as EventCategory,
    categoryLabel: row.category_label,
    description: row.description ?? undefined,
    isAllDay: row.is_all_day,
    isHighlight: row.is_highlight ?? undefined,
  }))
}

/**
 * Up to `limit` active testimonials. The selection rotates once a day rather
 * than on every request, so the page stays cacheable and Google sees stable HTML.
 */
async function getTestimonials(limit = 5): Promise<TestimonialItem[]> {
  const { data, error } = await createPublicClient()
    .from('parent_testimonials')
    .select('id, parent_name, child_year, quote, asset:media_assets(id, storage_path, alt)')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
  if (error) throw error

  const rows = (data ?? []) as unknown as TestimonialItem[]
  if (rows.length <= limit) return rows
  const day = Math.floor(Date.now() / 86_400_000)
  const start = day % rows.length
  return [...rows.slice(start), ...rows.slice(0, start)].slice(0, limit)
}

async function getPhotoStrip(): Promise<StripPhoto[]> {
  // campus_photo_strip is not in the generated Database types yet.
  const db = createPublicClient() as unknown as SupabaseClient
  const { data, error } = await db
    .from('campus_photo_strip')
    .select('id, caption, asset:media_assets(storage_path, alt)')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .limit(24)
  if (error) throw error

  return (data ?? []).map((row) => {
    const asset = (Array.isArray(row.asset) ? row.asset[0] : row.asset) as
      | { storage_path?: string; alt?: string }
      | null
    return {
      id: row.id as string,
      caption: row.caption as string,
      src: getMediaUrl(asset?.storage_path),
      alt: asset?.alt ?? (row.caption as string),
    }
  })
}

/** Resolves to an empty list when a query fails, so one bad table never takes the page down. */
async function safe<T>(label: string, query: () => Promise<T[]>): Promise<T[]> {
  try {
    return await query()
  } catch (err) {
    console.error(`[home] ${label} query failed`, err)
    return []
  }
}

export async function getHomeData(): Promise<HomeData> {
  const [news, events, testimonials, photos] = await Promise.all([
    safe('news', getLatestNews),
    safe('events', getCalendarEvents),
    safe('testimonials', () => getTestimonials()),
    safe('photo strip', getPhotoStrip),
  ])
  return { news, events, testimonials, photos }
}
