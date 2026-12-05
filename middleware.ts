import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isPortalPath, PORTAL_ENABLED } from '@/lib/portal'

/**
 * While the portal is offline, send portal, login, dashboard, and portal API
 * requests back to the marketing home page. 302 (not 301/308) so browsers do
 * not cache the redirect after the portal is turned back on.
 */
export function middleware(request: NextRequest) {
  if (PORTAL_ENABLED || !isPortalPath(request.nextUrl.pathname)) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = '/'
  url.search = ''
  const response = NextResponse.redirect(url, 302)
  response.headers.set('Cache-Control', 'no-store')
  return response
}

export const config = {
  // Run on every route except Next internals so mixed-case paths such as
  // /PORTAL still match. isPortalPath() decides what actually redirects.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
