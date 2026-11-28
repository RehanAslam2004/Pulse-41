export interface CaseStudy {
  id?: string
  tag: string
  industry: string
  title: string
  slug: string
  challenge: string
  solution: string
  result: string
  metrics?: { label: string; value: string }[]
  timeline?: string
  clientType?: string
  tech: string[]
  coverImageUrl?: string
  isFeatured?: boolean
}

/**
 * Representative Architecture Blueprints demonstrating Pulse41's engineering
 * capabilities across core sectors. No unverified client names or fabricated
 * performance statistics are published.
 */
export const fallbackCaseStudies: CaseStudy[] = [
  {
    tag: 'SOFTWARE',
    industry: 'RETAIL & E-COMMERCE',
    title: 'Digital Commerce & Inventory Engine',
    slug: 'digital-commerce-inventory-engine',
    challenge:
      'Multi-channel merchants often struggle with fragmented storefront tools, delayed stock updates across warehouses, and manual order reconciliation.',
    solution:
      'A modular commerce architecture built on Next.js and PostgreSQL with centralized inventory synchronization, API-driven ERP integration, and customer self-service portals.',
    result:
      'Designed to unify catalog management, automate order routing across fulfillment hubs, and reduce manual back-office reconciliation.',
    metrics: [
      { label: 'Blueprint Type', value: 'Reference Architecture' },
      { label: 'Core Focus', value: 'Multi-Warehouse Sync' },
      { label: 'Engagement Model', value: 'Scoped per SOW' },
    ],
    timeline: 'Typical Scope: 10–14 Weeks',
    clientType: 'Representative Blueprint — Retail & E-Commerce',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS Cloud', 'REST / Webhooks'],
    coverImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    isFeatured: true,
  },
  {
    tag: 'AI',
    industry: 'FINANCIAL SERVICES',
    title: 'Automated Risk & Intelligence Dashboard',
    slug: 'automated-risk-intelligence-dashboard',
    challenge:
      'Financial operations teams handling high-volume transaction feeds need timely anomaly alerts and clear audit trails without overwhelming analysts with false positives.',
    solution:
      'An event-driven analytics pipeline combining structured rule checks, ML scoring models, human-in-the-loop escalation queues, and role-based executive dashboards.',
    result:
      'Structured to surface risk flags faster, standardize audit logging, and give leadership clear operational visibility across reporting cycles.',
    metrics: [
      { label: 'Blueprint Type', value: 'Reference Architecture' },
      { label: 'Core Focus', value: 'Governed ML Alerts' },
      { label: 'Engagement Model', value: 'Scoped per SOW' },
    ],
    timeline: 'Typical Scope: 8–12 Weeks',
    clientType: 'Representative Blueprint — Financial Operations',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Azure Cloud', 'Event Queues'],
    coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80',
    isFeatured: true,
  },
  {
    tag: 'WEB',
    industry: 'EDUCATION & EDTECH',
    title: 'Enterprise Learning & Assessment Platform',
    slug: 'enterprise-learning-assessment-platform',
    challenge:
      'Training providers and academic institutions often manage courses, online exams, and student records across disconnected legacy systems.',
    solution:
      'A multi-tenant learning platform featuring modular curriculum builders, online assessment workflows, cohort reporting, and digital credential issuance.',
    result:
      'Designed to centralize course delivery, streamline grading and cohort tracking, and simplify administrative operations across campuses.',
    metrics: [
      { label: 'Blueprint Type', value: 'Reference Architecture' },
      { label: 'Core Focus', value: 'Multi-Tenant LMS' },
      { label: 'Engagement Model', value: 'Scoped per SOW' },
    ],
    timeline: 'Typical Scope: 12–16 Weeks',
    clientType: 'Representative Blueprint — Education & Training',
    tech: ['React', 'TypeScript', 'PostgreSQL', 'Docker', 'REST APIs'],
    coverImageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&auto=format&fit=crop&q=80',
    isFeatured: true,
  },
  {
    tag: 'MOBILE',
    industry: 'HEALTHCARE',
    title: 'Secure Patient Services & Portal App',
    slug: 'secure-patient-services-portal-app',
    challenge:
      'Healthcare clinics and care networks need accessible digital tools for appointment booking, patient intake, and care updates without increasing front-desk workload.',
    solution:
      'An encrypted web and mobile patient portal engineered with role-based access controls, appointment scheduling, digital intake forms, and FHIR-compatible API integration.',
    result:
      'Designed to improve patient self-service access, streamline intake documentation, and support privacy-aware clinical communication.',
    metrics: [
      { label: 'Blueprint Type', value: 'Reference Architecture' },
      { label: 'Core Focus', value: 'Privacy-Aware Portal' },
      { label: 'Engagement Model', value: 'Scoped per SOW' },
    ],
    timeline: 'Typical Scope: 10–14 Weeks',
    clientType: 'Representative Blueprint — Healthcare Services',
    tech: ['React Native', 'Node.js', 'FHIR API', 'AWS Cloud', 'PostgreSQL'],
    coverImageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80',
    isFeatured: true,
  },
]
