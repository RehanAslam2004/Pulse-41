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
 * Engineering focus showcase cards for the homepage draggable card stack.
 * Uses abstract/technology visuals (zero stock-photo models presented as Pulse41 employees).
 */
export const studioCards: StudioCard[] = [
  {
    id: 'ai-systems',
    category: 'Applied AI',
    title: 'Governed AI & RAG Systems',
    caption: 'How we scope, ground, and verify enterprise AI assistants and document workflows before rollout.',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Abstract 3D neural structure representing applied AI engineering',
    ctaLabel: 'AI Solutions',
    href: '/ai-solutions',
    accent: '#2563EB',
  },
  {
    id: 'design-systems',
    category: 'Product UI',
    title: 'Design Systems & Web UX',
    caption: 'From technical wireframes to responsive, WCAG-aware component libraries across web and mobile.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Abstract blue geometric surfaces representing product design systems',
    ctaLabel: 'Services',
    href: '/services/software-engineering',
    accent: '#3B82F6',
  },
  {
    id: 'software-delivery',
    category: 'Engineering',
    title: 'Structured Software Delivery',
    caption: 'Milestone-based execution, automated testing, and cross-time-zone shipping for US, UK, and EU teams.',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Global digital network visualization representing remote software delivery',
    ctaLabel: 'About Pulse41',
    href: '/about',
    accent: '#1D4ED8',
  },
  {
    id: 'cloud-systems',
    category: 'Cloud & DevOps',
    title: 'Cloud Platforms & Security',
    caption: 'Infrastructure-as-code templates, CI/CD release gates, access governance, and observability.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Macro circuit board hardware representing cloud and platform engineering',
    ctaLabel: 'Solutions',
    href: '/solutions',
    accent: '#0F172A',
  },
  {
    id: 'growth-analytics',
    category: 'Data & Growth',
    title: 'Analytics & Digital Growth',
    caption: 'Connecting technical SEO, conversion engineering, and structured reporting dashboards.',
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900&h=1200&fit=crop&q=85',
    imageAlt: 'Digital analytics charts representing data intelligence and growth engineering',
    ctaLabel: 'Insights',
    href: '/insights',
    accent: '#2563EB',
  },
]

/**
 * Official external social media links.
 * Intentionally empty until management supplies verified LinkedIn, GitHub, Instagram, and YouTube URLs.
 * Do not populate with internal website routes.
 */
export const studioSocialLinks: SocialLink[] = []
