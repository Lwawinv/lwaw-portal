import PortalGate from '@/components/PortalGate'

export const dynamic = 'force-dynamic'

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <PortalGate>{children}</PortalGate>
}
