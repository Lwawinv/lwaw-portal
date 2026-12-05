/**
 * Master switch for the borrower login portal.
 *
 * Off by default so the public marketing site stays up while Supabase is paused.
 * While this is false, /portal, /dashboard, /tools, /login, and the portal API
 * routes redirect to the home page, the public site hides every login link,
 * and the homepage card and FAQ use phone and email instead of portal wording.
 *
 * Re-enable (either one is enough — then redeploy):
 *   1. Change PORTAL_ENABLED_BY_CODE below from false to true.
 *   2. Set NEXT_PUBLIC_PORTAL_ENABLED=true.
 *      That variable is inlined at build time, including into the nav links.
 */
const PORTAL_ENABLED_BY_CODE = false

export const PORTAL_ENABLED =
  PORTAL_ENABLED_BY_CODE || process.env.NEXT_PUBLIC_PORTAL_ENABLED === 'true'

export const PORTAL_PATH_PREFIXES = [
  '/portal',
  '/dashboard',
  '/tools',
  '/login',
  '/api/portal-auth',
  '/api/admin-login',
  '/api/admin-credentials',
  '/api/payments',
] as const

export function isPortalPath(pathname: string) {
  const path = pathname.toLowerCase()
  return PORTAL_PATH_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  )
}
