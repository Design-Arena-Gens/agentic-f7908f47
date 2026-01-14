import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Testemunho - Share Your Story',
  description: 'Collect and showcase authentic testimonials',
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
