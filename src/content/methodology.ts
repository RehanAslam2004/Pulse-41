/* ── Pulse41 Working Approach — 5-Step Delivery Process ─────────────── */

export interface MethodologyStep {
  num: string
  title: string
  description: string
  focus: string
}

export const methodology: MethodologyStep[] = [
  {
    num: '01',
    title: 'UNDERSTAND',
    description: 'We learn about your business, objectives, operational challenges, and customer requirements.',
    focus: 'Discovery conversations, business goals, current workflows, and requirement scoping.',
  },
  {
    num: '02',
    title: 'STRATEGIZE',
    description: 'We identify practical solutions, technologies, channels, and operational resources.',
    focus: 'Solution architecture, technology selection, campaign direction, and team structure.',
  },
  {
    num: '03',
    title: 'PLAN',
    description: 'We establish written project scope, responsibilities, timelines, and delivery expectations.',
    focus: 'Milestones, SOW clarity, communication cadence, and acceptance criteria.',
  },
  {
    num: '04',
    title: 'EXECUTE',
    description: 'Our technical and operational teams deliver software, AI workflows, marketing, or sales operations.',
    focus: 'Structured engineering, QA testing, campaign launch, and transparent progress updates.',
  },
  {
    num: '05',
    title: 'SUPPORT & IMPROVE',
    description: 'We maintain clear communication, monitor performance, and refine systems for lasting growth.',
    focus: 'Ongoing maintenance, KPI reviews, optimization cycles, and long-term partnership support.',
  },
]

export const qualityAssuranceControls = [
  'Peer code reviews and structured testing across web, mobile, and integration deliverables.',
  'Written acceptance criteria and milestone sign-off before production releases.',
  'Cross-browser, mobile responsiveness, and performance checks prior to launch.',
  'Clear communication cadence aligned with US business hours.',
  'WCAG-aware interface practices for public websites and customer portals.',
]

export const informationSecurityPractices = [
  'Role-based access control, least-privilege principles, and multi-factor authentication on project infrastructure.',
  'Secure secrets management with zero credentials stored in source repositories.',
  'Encrypted data transmission (TLS/HTTPS) and encryption for stored application data.',
  'Regular dependency vulnerability scanning and timely patch management.',
  'Confidentiality agreements and IP ownership terms defined clearly in each Statement of Work.',
]

export const evidenceStandard = [
  'Written scope, milestones, and change requests agreed before work proceeds.',
  'Transparent reporting across software sprints, marketing campaigns, and outbound sales.',
  'Clear labeling of demonstrations, prior experience, and Pulse41 client projects.',
]
