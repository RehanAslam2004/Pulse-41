import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/pages/AboutPageClient'

export const metadata: Metadata = {
  title: 'About Pulse41',
  description:
    'Pulse41 is a US-focused technology and business solutions company with a presence in Frisco, Texas and operational capabilities in Pakistan.',
  openGraph: {
    title: 'About Pulse41 | Technology. AI. Business Growth.',
    description:
      'Combining US market experience, technical expertise, sales capabilities, and global operations to help businesses grow and scale.',
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
