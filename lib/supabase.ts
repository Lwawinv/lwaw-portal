import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let cached: SupabaseClient | undefined

/**
 * Creates the Supabase client on first use. Importing this module does not
 * connect, and does not throw when the public site is built without credentials.
 */
export function getSupabase(): SupabaseClient {
  if (cached) return cached
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase environment variables are not configured.')
  }
  cached = createClient(supabaseUrl, supabaseAnonKey)
  return cached
}

/** Same lazy client, for existing `supabase.from(...)` call sites. */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = getSupabase()
    const value = Reflect.get(client, prop, receiver)
    return typeof value === 'function' ? value.bind(client) : value
  },
})
