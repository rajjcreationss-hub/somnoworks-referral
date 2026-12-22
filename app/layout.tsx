import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SomnoWorks / CardioWorx — Referral Portal',
  description: 'Physician referral portal for SomnoWorks and CardioWorx',
  appleWebApp: { title: 'Referrals', capable: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
