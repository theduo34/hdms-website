// supabase/seed/sample-data.ts
//
// SAMPLE (demo) content so the site looks populated while real content is being prepared.
// Every row is marked: news slugs start with "sample-" and calendar event ids start with "sample-ev-".
//
// Usage:
//   bun run supabase/seed/sample-data.ts add      # insert or refresh the sample rows
//   bun run supabase/seed/sample-data.ts remove   # delete every sample row (real content is untouched)
//
// Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.

import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { resolve } from 'path'
import { ASSET } from './constants'

config({ path: resolve(process.cwd(), '.env.local') })

const NEWS_PREFIX = 'sample-'
const EVENT_PREFIX = 'sample-ev-'

const p = (text: string) => ({ type: 'paragraph' as const, text })

const news = [
  {
    slug: 'sample-christmas-carol-service-2026',
    category: 'event', category_label: 'Events',
    headline: 'Voices Lifted at Our 2026 Christmas Carol Service',
    excerpt: 'Families filled the assembly hall as every class, from Little Angels to JHS, shared carols, readings and a nativity play.',
    cover_asset_id: ASSET.NEWS_CAROLS,
    published_at: '2026-12-18T16:00:00Z',
    content: [
      p('Families filled the assembly hall for our annual Christmas Carol Service, a much-loved evening that closes the first term.'),
      p('Every class took part, from the Little Angels singing their first carols to the JHS choir leading the congregation in the final hymn.'),
      p('Thank you to all the parents who joined us and to the staff who prepared the children so carefully.'),
    ],
  },
  {
    slug: 'sample-term-1-ends-holiday-notes-2026',
    category: 'announcement', category_label: 'Announcement',
    headline: 'Term 1 Ends: Holiday Notes for Families',
    excerpt: 'School closes on Saturday 19 December and reopens for Term 2 on Monday 11 January 2027. Here is what families need to know.',
    cover_asset_id: ASSET.NEWS_ANNOUNCE1,
    published_at: '2026-12-15T09:00:00Z',
    content: [
      p('Term 1 ends on Saturday 19 December. Term 2 begins on Monday 11 January 2027.'),
      p('End-of-term reports will be shared with families before the holiday. Please contact the school office with any questions.'),
      p('We wish every HDM family a restful and joyful Christmas season.'),
    ],
  },
  {
    slug: 'sample-open-day-january-2027',
    category: 'announcement', category_label: 'Admissions',
    headline: 'Admissions Open Day: Saturday 23 January 2027',
    excerpt: 'Prospective families are invited to tour our classrooms, meet our teachers and learn how the Montessori approach works at HDM.',
    cover_asset_id: ASSET.NEWS_OPENDAY,
    published_at: '2026-12-10T09:00:00Z',
    content: [
      p('We are delighted to welcome prospective families to our Admissions Open Day on Saturday 23 January 2027.'),
      p('Visitors will tour our classrooms, see Montessori materials in use, and meet the teachers who guide our pupils each day.'),
      p('To reserve a place, please book a visit through the Admissions page.'),
    ],
  },
  {
    slug: 'sample-robotics-club-showcase-2026',
    category: 'news', category_label: 'School News',
    headline: 'Robotics Club Shows Off a Term of Building and Coding',
    excerpt: 'Upper Primary and JHS pupils demonstrated the robots they designed, built and programmed during Term 1.',
    cover_asset_id: ASSET.NEWS_ROBOTICS,
    published_at: '2026-12-04T14:00:00Z',
    content: [
      p('Members of our Robotics Club presented the projects they have worked on throughout the term.'),
      p('Teams explained how they planned each design, tested it, and improved it after every attempt - the same patient, hands-on approach at the heart of Montessori learning.'),
    ],
  },
  {
    slug: 'sample-end-of-term-exams-2026',
    category: 'announcement', category_label: 'Announcement',
    headline: 'End-of-Term Assessments Begin 30 November',
    excerpt: 'Assessments for Lower Primary to JHS run from 30 November to 4 December. Timetables have been shared with each class.',
    cover_asset_id: ASSET.NEWS_EXAMS,
    published_at: '2026-11-25T09:00:00Z',
    content: [
      p('End-of-term assessments run from Monday 30 November to Friday 4 December for Lower Primary through JHS.'),
      p('Please make sure your child arrives on time and well rested each day.'),
    ],
  },
  {
    slug: 'sample-career-day-2026',
    category: 'news', category_label: 'School News',
    headline: 'Career Day Opens Young Eyes to New Possibilities',
    excerpt: 'Parents and friends of the school shared their work in health, engineering, business and the arts with our pupils.',
    cover_asset_id: ASSET.NEWS_CAREERDAY,
    published_at: '2026-11-20T15:00:00Z',
    content: [
      p('Our Career Day brought parents and friends of the school into classrooms to talk about the work they do.'),
      p('Pupils asked thoughtful questions and left with fresh ideas about what they might become.'),
    ],
  },
  {
    slug: 'sample-inter-house-athletics-trials-2026',
    category: 'news', category_label: 'Sports',
    headline: 'Houses Gear Up With Athletics Trials',
    excerpt: 'Pupils from all four houses competed in sprint and relay trials ahead of next term’s Inter-House Sports Day.',
    cover_asset_id: ASSET.NEWS_SPORTSDAY,
    published_at: '2026-11-13T15:00:00Z',
    content: [
      p('All four houses held athletics trials this week to choose their teams for the Inter-House Sports Day in March.'),
      p('The friendly rivalry is already building - well done to every pupil who took part.'),
    ],
  },
].map((n) => ({ ...n, author: 'HDM Communications', featured: false }))

type Category = 'academic' | 'event' | 'holiday' | 'exam' | 'sports' | 'cultural'
const LABEL: Record<Category, string> = {
  academic: 'Academic', event: 'School Event', holiday: 'Holiday', exam: 'Examination', sports: 'Sports', cultural: 'Cultural',
}

const ev = (
  n: number, title: string, date: string, category: Category,
  extra: { end_date?: string; time?: string; end_time?: string; location?: string; description?: string; highlight?: boolean } = {},
) => ({
  id: `${EVENT_PREFIX}${String(n).padStart(2, '0')}`,
  title, date, category, category_label: LABEL[category],
  end_date: extra.end_date ?? null,
  time: extra.time ?? null,
  end_time: extra.end_time ?? null,
  location: extra.location ?? null,
  description: extra.description ?? null,
  is_all_day: !extra.time,
  is_highlight: extra.highlight ?? false,
})

const events = [
  ev(1, 'Christmas Carol Service', '2026-12-18', 'cultural', { time: '16:00', end_time: '18:00', location: 'Assembly Hall', description: 'Carols, readings and a nativity play by every class.', highlight: true }),
  ev(2, 'Term 1 Ends - Christmas Break', '2026-12-19', 'holiday', { end_date: '2027-01-10', description: 'School closes for the Christmas holiday.' }),
  ev(3, 'Christmas Day', '2026-12-25', 'holiday'),
  ev(4, "New Year's Day", '2027-01-01', 'holiday'),
  ev(5, 'Constitution Day', '2027-01-07', 'holiday', { description: 'Public holiday.' }),
  ev(6, 'Term 2 Begins', '2027-01-11', 'academic', { time: '07:30', description: 'Welcome back! Classes resume for all year groups.', highlight: true }),
  ev(7, 'Admissions Open Day', '2027-01-23', 'event', { time: '09:00', end_time: '13:00', location: 'Main Campus', description: 'Tours, classroom visits and meetings with our teachers for prospective families.', highlight: true }),
  ev(8, 'Inter-House Football Gala', '2027-02-05', 'sports', { time: '14:00', end_time: '17:00', location: 'School Field' }),
  ev(9, 'Science & Robotics Fair', '2027-02-19', 'academic', { time: '10:00', end_time: '14:00', location: 'Assembly Hall', description: 'Pupils present their science and robotics projects to families.' }),
  ev(10, 'Parent-Teacher Conferences', '2027-02-26', 'academic', { time: '13:00', end_time: '17:00', description: 'One-to-one meetings on each child’s progress.' }),
  ev(11, 'Independence Day Cultural Celebration', '2027-03-05', 'cultural', { time: '09:00', end_time: '12:00', location: 'School Field', description: 'Traditional dress, drumming, dance and poetry.', highlight: true }),
  ev(12, 'Independence Day', '2027-03-06', 'holiday', { description: 'Public holiday.' }),
  ev(13, 'Mid-Term Assessments', '2027-03-15', 'exam', { end_date: '2027-03-19', description: 'Lower Primary to JHS.' }),
  ev(14, 'Inter-House Sports Day', '2027-03-26', 'sports', { time: '08:30', end_time: '15:00', location: 'School Field', description: 'Our four houses compete in track and field events.', highlight: true }),
]

async function main() {
  const mode = process.argv[2]
  if (mode !== 'add' && mode !== 'remove') {
    console.error('Usage: bun run supabase/seed/sample-data.ts add|remove')
    process.exit(1)
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local')
    process.exit(1)
  }
  const db = createClient(url, key, { auth: { persistSession: false } })

  if (mode === 'add') {
    const n = await db.from('news_posts').upsert(news, { onConflict: 'slug' }).select('slug')
    if (n.error) throw new Error(`news_posts: ${n.error.message}`)
    const e = await db.from('calendar_events').upsert(events, { onConflict: 'id' }).select('id')
    if (e.error) throw new Error(`calendar_events: ${e.error.message}`)
    console.log(`Added/updated ${n.data.length} sample news posts and ${e.data.length} sample calendar events.`)
  } else {
    const n = await db.from('news_posts').delete().like('slug', `${NEWS_PREFIX}%`).select('slug')
    if (n.error) throw new Error(`news_posts: ${n.error.message}`)
    const e = await db.from('calendar_events').delete().like('id', `${EVENT_PREFIX}%`).select('id')
    if (e.error) throw new Error(`calendar_events: ${e.error.message}`)
    console.log(`Removed ${n.data.length} sample news posts and ${e.data.length} sample calendar events.`)
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
