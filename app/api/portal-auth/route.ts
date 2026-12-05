import { NextRequest, NextResponse } from 'next/server'
import { PORTAL_ENABLED } from '@/lib/portal'
import { getSupabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  if (!PORTAL_ENABLED) {
    return NextResponse.redirect(new URL('/', req.url), 302)
  }
  try {
    const supabase = getSupabase()
    const { username, password } = await req.json()
    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 })
    }
    const { data, error } = await supabase.rpc('verify_borrower_login', {
      p_username: String(username).trim().toLowerCase(),
      p_password: String(password),
    })
    if (error) {
      console.error('verify_borrower_login error:', error)
      return NextResponse.json({ error: 'Authentication service unavailable.' }, { status: 500 })
    }
    if (!data?.success) {
      return NextResponse.json({ error: data?.error || 'Invalid username or password.' }, { status: 401 })
    }
    return NextResponse.json({ success: true, borrowers: data.borrowers || [] })
  } catch (e) {
    console.error('portal-auth exception:', e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
