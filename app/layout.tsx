import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'LWAW Investments — Loan Servicing',
  description: 'LWAW Investments, LLC provides third-party loan servicing for seller-financed notes in Amarillo, Texas.',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>)
}