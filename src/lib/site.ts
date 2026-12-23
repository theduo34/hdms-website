/** Public site address, used for absolute links in metadata, structured data, the sitemap and llms.txt. */
export const SITE_URL = 'https://www.hdm.edu.gh'

export const SCHOOL_NAME = "HDM Heaven's Dew Montessori"
export const SCHOOL_FULL_NAME = "Heaven's Dew Montessori School"

/** Absolute URL for a site path ("/programmes" → "https://www.hdm.edu.gh/programmes"). */
export const absoluteUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`)

/** Sample rows (see supabase/seed/sample-data.ts) must never be presented as real school information. */
export const isSampleSlug = (slugOrId: string) => slugOrId.startsWith('sample-')
