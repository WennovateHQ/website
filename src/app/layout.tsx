import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wennovate Consulting - Bringing Your Business Ideas to Life',
  description: 'Strategic innovation consulting firm specializing in transforming innovative concepts into market-ready solutions through proven methodologies and expert guidance.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
