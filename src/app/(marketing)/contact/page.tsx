import type { Metadata } from 'next'
import { ContactPageClient } from '@/components/pages/ContactPageClient'

export const metadata: Metadata = {
  title: 'Contact Us & Project Discovery',
  description:
    'Start a conversation with Pulse41 technical leadership. Discuss your software engineering, applied AI, or platform modernization project.',
  openGraph: {
    title: 'Contact Us & Project Discovery | Pulse41',
    description:
      'Contact Pulse41 to discuss your software engineering, AI, cloud, or digital growth requirements and schedule a structured discovery call.',
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}
