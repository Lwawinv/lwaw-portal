import { redirect } from 'next/navigation'
import { PORTAL_ENABLED } from '@/lib/portal'

/**
 * Backup for the middleware redirect. If a portal route is rendered, send the
 * visitor home before any portal UI loads. Portal code stays in the tree.
 */
export default function PortalGate({ children }: { children: React.ReactNode }) {
  if (!PORTAL_ENABLED) redirect('/')
  return children
}
