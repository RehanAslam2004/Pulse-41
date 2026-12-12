export interface StudioCard {
  id: string
  category: string
  title: string
  caption: string
  imageUrl: string
  imageAlt: string
  ctaLabel: string
  href: string
  accent: string
}

export interface SocialLink {
  name: string
  handle: string
  href: string
}

/**
 * Demonstration projects showcase cards for the homepage draggable card stack.
 * All 5 entries are clearly labeled "Demonstration · In Development".
 */
export const studioCards: StudioCard[] = [
  {
    id: 'ai-receptionist',
    category: 'Demonstration · In Development',
    title: 'AI-Powered Business Receptionist',
    caption: '24/7 inbound call answering, FAQ responses, smart call routing, and instant CRM lead capture.',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Abstract neural network visual representing an AI business receptionist',
    ctaLabel: 'AI Receptionist Demo',
    href: '/projects/ai-business-receptionist',
    accent: '#2563EB',
  },
  {
    id: 'ai-voice-booking',
    category: 'Demonstration · In Development',
    title: 'AI Voice Agent for Appointment Booking',
    caption: 'Automated prospect qualification, real-time calendar booking, and follow-up reminders.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Analytics and scheduling dashboard representing AI voice appointment booking',
    ctaLabel: 'Voice Booking Demo',
    href: '/projects/ai-voice-agent-appointment-booking',
    accent: '#3B82F6',
  },
  {
    id: 'modern-website',
    category: 'Demonstration · In Development',
    title: 'Modern Business Website',
    caption: 'Fast, mobile-first corporate website template engineered for technical SEO and lead conversion.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Modern web interface layout representing a business website build',
    ctaLabel: 'Business Website Demo',
    href: '/projects/modern-business-website',
    accent: '#1D4ED8',
  },
  {
    id: 'crm-automation',
    category: 'Demonstration · In Development',
    title: 'CRM & Business Workflow Automation',
    caption: 'Connected web forms, CRM pipeline stages, automated follow-up tasks, and internal alerts.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Circuit architecture visual representing CRM and workflow automation',
    ctaLabel: 'CRM Automation Demo',
    href: '/projects/crm-business-workflow-automation',
    accent: '#0F172A',
  },
  {
    id: 'lead-gen-sales',
    category: 'Demonstration · In Development',
    title: 'Lead Generation & Sales Process',
    caption: 'Structured B2B ICP research, multi-channel outreach cadences, and appointment handoff workflows.',
    imageUrl: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Structured pipeline workflow visual representing B2B lead generation and sales operations',
    ctaLabel: 'Sales Process Demo',
    href: '/projects/lead-generation-sales-process-demo',
    accent: '#2563EB',
  },
]

/**
 * Official external social media links.
 * Intentionally empty until management supplies verified LinkedIn, GitHub, Instagram, and YouTube URLs.
 */
export const studioSocialLinks: SocialLink[] = []
