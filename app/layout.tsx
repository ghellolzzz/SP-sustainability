import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GreenScore SP | The Sustainability Passport for Every Student',
  description: 'Make sustainability a student identity. GreenScore SP rewards eco-friendly actions on campus with points, levels, and real SP perks.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
