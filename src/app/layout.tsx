import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pulse41.com'),
  title: {
    template: '%s | Pulse41',
    default: 'Pulse41 — Technology. AI. Business Growth.',
  },
  description:
    'Pulse41 is a US-focused technology and business solutions company combining software development, AI automation, digital marketing, call center operations, and international business development.',
  keywords: [
    'Pulse41',
    'technology solutions',
    'software development',
    'AI automation',
    'digital marketing',
    'call center operations',
    'business development',
    'Frisco Texas',
  ],
  openGraph: {
    title: 'Pulse41 — Technology. AI. Business Growth.',
    description:
      'US-focused technology and business solutions company with a presence in Frisco, Texas and operational capabilities in Pakistan.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Pulse41',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pulse41 — Technology. AI. Business Growth.',
    description:
      'We combine US market experience, technical expertise, and global operational capabilities to help businesses grow, innovate, and scale.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Pulse41',
  url: 'https://pulse41.com',
  slogan: 'Technology. AI. Business Growth.',
  email: 'contact@pulse41.com',
  description:
    'US-focused technology and business solutions company combining software development, AI automation, digital marketing, sales operations, and international business development.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5 Cowboys Way, Ste 300',
    addressLocality: 'Frisco',
    addressRegion: 'TX',
    postalCode: '75034',
    addressCountry: 'US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://iiolrkvwvpekochuclwu.supabase.co" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
