import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import type { Database } from './types'

/**
 * Cookie-free anon client for public, cacheable reads in server components.
 *
 * Unlike `server.ts`, it never touches `cookies()`, so pages that use it can be
 * statically generated and revalidated (ISR). Use it only for data that is
 * public under RLS. Never use it for anything tied to the signed-in user.
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
}
