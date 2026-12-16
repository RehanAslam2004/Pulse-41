import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/pages/AboutPageClient'

export const metadata: Metadata = {
  title: 'About Pulse41 — Company Profile & Capabilities',
  description:
    'Explore the complete Pulse41 company profile: US-focused software development, AI automation, digital marketing, and operational delivery with a presence in Frisco, Texas and operations in Pakistan. Download the full PDF brochure.',
  openGraph: {
    title: 'About Pulse41 | Technology. AI. Business Growth.',
    description:
      'Complete company profile, leadership, 9 business divisions, and 1-click downloadable PDF brochure.',
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
