export type ProjectType =
  | 'client-project'
  | 'previous-work'
  | 'founder-experience'
  | 'team-experience'
  | 'demonstration'

export const projectTypeLabels: Record<ProjectType, string> = {
  'client-project': 'Pulse41 Client Project',
  'previous-work': 'Selected Previous Work',
  'founder-experience': 'Founder Experience',
  'team-experience': 'Team Experience',
  demonstration: 'Demonstration',
}

export type ProjectStatus = 'available' | 'in-development'

export interface Project {
  id?: string
  slug: string
  title: string
  projectType: ProjectType
  division: string
  divisionLabel: string
  tag: string
  industry: string
  summary: string
  challenge: string
  approach: string
  solution: string
  result: string
  capabilities: string[]
  tech: string[]
  coverImageUrl?: string
  status?: ProjectStatus
  isFeatured?: boolean
  metrics?: { label: string; value: string }[]
  timeline?: string
  clientType?: string
}

/**
 * Pulse41 Projects & Selected Work Portfolio.
 * Every entry carries an explicit projectType label. Demonstrations are clearly
 * marked "In Development" and are never presented as Pulse41 client deliveries.
 */
export const fallbackProjects: Project[] = [
  {
    slug: 'ai-business-receptionist',
    title: 'AI-Powered Business Receptionist',
    projectType: 'demonstration',
    division: 'ai-automation',
    divisionLabel: 'AI & Business Automation',
    tag: 'AI',
    industry: 'AI & Business Automation',
    summary:
      'An interactive demonstration of an AI receptionist that answers inbound business calls, qualifies caller intent, and routes inquiries to the right team.',
    challenge:
      'Growing US service businesses frequently miss inbound calls during busy periods or after business hours, leading to lost inquiries and slow customer response times.',
    approach:
      'Built around natural conversational call handling, structured business FAQ grounding, smart call routing rules, and instant CRM inquiry logging with human escalation paths.',
    solution:
      'A configurable AI receptionist workflow capable of greeting callers, answering standard service questions, capturing lead details, and forwarding urgent requests to live staff.',
    result:
      'Demonstration project currently in development to showcase Pulse41’s inbound AI call-handling capabilities.',
    capabilities: [
      '24/7 inbound call answering & intent recognition',
      'Business-specific FAQ & service-area responses',
      'Structured lead capture & CRM webhook logging',
      'Live human escalation & call transfer rules',
    ],
    tech: ['Voice AI', 'LLM Routing', 'Telephony / SIP', 'CRM Webhooks', 'Node.js'],
    coverImageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop&q=80',
    status: 'in-development',
    isFeatured: true,
    clientType: 'Demonstration · In Development',
  },
  {
    slug: 'ai-voice-agent-appointment-booking',
    title: 'AI Voice Agent for Appointment Booking',
    projectType: 'demonstration',
    division: 'ai-automation',
    divisionLabel: 'AI & Business Automation',
    tag: 'AI',
    industry: 'AI & Business Automation',
    summary:
      'A demonstration voice agent designed to qualify prospects, check live calendar availability, book consultations, and trigger automated confirmation reminders.',
    challenge:
      'Appointment-driven businesses spend significant staff hours playing phone tag to schedule, confirm, and reschedule client consultations.',
    approach:
      'Combines low-latency voice synthesis, real-time calendar availability checks, structured qualification prompts, and automated SMS/email follow-up triggers.',
    solution:
      'An end-to-end voice scheduling workflow that books appointments directly into a business calendar and updates the CRM pipeline automatically.',
    result:
      'Demonstration project currently in development to illustrate automated voice scheduling for US service businesses.',
    capabilities: [
      'Real-time calendar availability lookup & booking',
      'Prospect qualification before confirming slots',
      'Automated confirmation & rescheduling workflows',
      'Two-way CRM contact & appointment sync',
    ],
    tech: ['Voice AI', 'Calendar APIs', 'Webhooks', 'TypeScript', 'PostgreSQL'],
    coverImageUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80',
    status: 'in-development',
    isFeatured: false,
    clientType: 'Demonstration · In Development',
  },
  {
    slug: 'modern-business-website',
    title: 'Modern Business Website',
    projectType: 'demonstration',
    division: 'software-development',
    divisionLabel: 'Technology & Software Development',
    tag: 'WEB',
    industry: 'Technology & Software Development',
    summary:
      'A conversion-focused corporate website template built for US service providers, featuring fast page loads, technical SEO foundations, and structured lead capture.',
    challenge:
      'Many small and mid-sized businesses rely on slow, outdated websites that fail to communicate credibility on mobile devices or convert search visitors into inquiries.',
    approach:
      'Engineered with modern server-rendered web architecture, semantic SEO metadata, accessible UI components, and clean consultation forms routed directly into CRM workflows.',
    solution:
      'A responsive, fast-loading business web platform designed for clarity, local search readiness, and straightforward content management.',
    result:
      'Demonstration project currently in development to illustrate Pulse41’s modern web design and engineering standards.',
    capabilities: [
      'Responsive mobile-first layout & fast Core Web Vitals',
      'Structured technical SEO, schema & sitemap setup',
      'Clear service pages & conversion-oriented CTAs',
      'Validated lead forms connected to CRM & notifications',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SEO Schema'],
    coverImageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    status: 'in-development',
    isFeatured: false,
    clientType: 'Demonstration · In Development',
  },
  {
    slug: 'crm-business-workflow-automation',
    title: 'CRM & Business Workflow Automation',
    projectType: 'demonstration',
    division: 'ai-automation',
    divisionLabel: 'AI & Business Automation',
    tag: 'SOFTWARE',
    industry: 'AI & Business Automation',
    summary:
      'A connected workflow demonstration uniting web forms, CRM stages, automated follow-up tasks, and internal team alerts to eliminate manual data entry.',
    challenge:
      'Sales and operations teams lose time copying lead details across spreadsheets, email inboxes, CRMs, and invoicing tools, resulting in missed follow-ups.',
    approach:
      'Maps the full lead-to-onboarding workflow, connects system APIs with reliable webhooks, and builds rule-based routing, task creation, and pipeline reporting.',
    solution:
      'An automated CRM and operations pipeline that captures incoming leads, assigns owners, sends timely follow-ups, and surfaces pipeline status in one view.',
    result:
      'Demonstration project currently in development to showcase practical business process automation.',
    capabilities: [
      'Automated lead intake, enrichment & owner assignment',
      'Stage-triggered follow-up tasks & notifications',
      'Multi-system API & webhook synchronization',
      'Clean operational dashboards & audit logs',
    ],
    tech: ['CRM APIs', 'Workflow Engine', 'Node.js', 'PostgreSQL', 'REST Webhooks'],
    coverImageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
    status: 'in-development',
    isFeatured: false,
    clientType: 'Demonstration · In Development',
  },
  {
    slug: 'lead-generation-sales-process-demo',
    title: 'Business Lead Generation & Sales Process',
    projectType: 'demonstration',
    division: 'business-development',
    divisionLabel: 'Business Development & Sales Solutions',
    tag: 'SALES',
    industry: 'Business Development & Sales Solutions',
    summary:
      'A structured B2B outbound sales workflow demonstrating ideal customer profiling, multi-channel prospecting, appointment setting, and CRM pipeline reporting.',
    challenge:
      'Organizations entering new US or international markets often struggle to maintain consistent outbound prospecting without a structured script framework and CRM cadence.',
    approach:
      'Combines target account research, decision-maker verification, coordinated phone/email/LinkedIn outreach sequences, and clear appointment handoff criteria.',
    solution:
      'A repeatable B2B lead generation and appointment-setting operating model backed by transparent weekly reporting and CRM visibility.',
    result:
      'Demonstration project currently in development to show how Pulse41 structures B2B sales development operations.',
    capabilities: [
      'Ideal Customer Profile (ICP) & account list building',
      'Multi-channel outbound calling, email & LinkedIn cadences',
      'Structured qualification & appointment-setting handoff',
      'Weekly pipeline metrics & call-outcome reporting',
    ],
    tech: ['CRM Pipeline', 'Outbound Dialer', 'Prospect Research', 'Reporting Dashboards'],
    coverImageUrl:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&auto=format&fit=crop&q=80',
    status: 'in-development',
    isFeatured: false,
    clientType: 'Demonstration · In Development',
  },
]
