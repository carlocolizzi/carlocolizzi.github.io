import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Carlo Colizzi',
  description:
    'Portfolio of Carlo Colizzi — Robotics Engineer, Business Analyst, and Software Developer bridging engineering and business strategy.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.cdnfonts.com/css/roobert" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* Grain noise overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            opacity: 0.025,
          }}
        />
        <Navigation />
        <main className="pt-[88px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
