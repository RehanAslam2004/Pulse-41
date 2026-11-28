/* ── Pulse41 Corporate Content — Source of Truth ───────────────────── */
/* Standardized American English, verified operational scope, and       */
/* gated legal / payment configuration for pre-LLC & processor review.  */

export type PaymentCardNetwork = 'visa' | 'mastercard' | 'amex' | 'discover'

export const company = {
  name: 'Pulse41',
  legalName: 'Pulse41',
  tagline: 'TECH. THINK. THRIVE.',
  edition: 'US & International Market Edition',
  version: '2.1',
  hq: 'Remote-First Delivery | Serving US, EU, UK & International Markets',
  email: 'contact@pulse41.com',
  website: 'https://pulse41.com',

  /**
   * Legal & payment configuration.
   * Keep registeredAddress, governingLaw, and enabledCardNetworks empty until
   * LLC formation, legal counsel sign-off, and merchant processor approval are active.
   */
  legalConfig: {
    entityDisplayName: 'Pulse41',
    contactEmail: 'contact@pulse41.com',
    contactPath: '/contact',
    lastUpdated: 'November 2026',
    registeredAddress: '' as string,
    governingLaw: '' as string,
  },

  paymentMethods: {
    billingSummary: 'Invoice & Bank Transfer (per signed Statement of Work)',
    /** Populate only after merchant processor approval and active card network enablement. */
    enabledCardNetworks: [] as PaymentCardNetwork[],
  },

  /**
   * Canonical 4-pillar service taxonomy shared across Homepage, Navigation, Services, and Footer.
   */
  coreServicePillars: [
    {
      label: 'Software Engineering',
      href: '/services/software-engineering',
      shortDesc: 'Custom web applications, SaaS platforms, portals, and enterprise integrations.',
    },
    {
      label: 'AI & Automation',
      href: '/ai-solutions',
      shortDesc: 'Governed AI assistants, document processing, and workflow automation.',
    },
    {
      label: 'Cloud & Cybersecurity',
      href: '/services/cloud-devops',
      shortDesc: 'Cloud architecture, CI/CD reliability, security controls, and managed operations.',
    },
    {
      label: 'Digital Growth',
      href: '/services/digital-marketing',
      shortDesc: 'Technical SEO, analytics, conversion optimization, and demand generation.',
    },
  ],

  // Executive Profile
  primaryRole: 'Software engineering, applied AI, cloud, and digital technology partner',
  priorityMarkets: ['United States', 'European Union', 'United Kingdom', 'Selected international markets'],
  clientSegments: [
    'SMEs',
    'Enterprises',
    'Startups',
    'Institutions',
    'Public and social-impact organizations',
  ],
  deliveryModels: [
    'Fixed-scope projects',
    'Retainers',
    'Dedicated teams',
    'Staff augmentation',
    'Managed services',
    'White-label delivery',
    'Offshore development center (ODC)',
    'Joint delivery',
    'Build-operate-transfer (BOT)',
    'Training programs',
  ],
  differentiator:
    'One accountable team connecting software engineering, applied AI, cloud operations, and measurable digital growth.',

  overview:
    'Pulse41 is an international technology partner helping organizations design, build, modernize, and grow digital products. We combine software engineering, AI and automation, cloud and cybersecurity, data systems, and digital marketing under one structured delivery model.',

  offshorePositioning:
    'For clients in the United States, United Kingdom, and Europe, Pulse41 provides documentation-led remote delivery—working directly with internal leadership teams or behind agencies and consultancies through white-label partnerships.',

  purpose:
    'This site outlines Pulse41’s service practices and configurable solution packages. Every engagement is scoped through discovery and established only via an approved proposal, master agreement, and signed Statement of Work (SOW).',

  // Company Positioning
  vision:
    'To be a dependable international technology partner recognized for disciplined software engineering, responsible AI, and clear commercial execution.',

  mission:
    'To turn complex operational challenges into reliable software products, practical automation, secure cloud platforms, and measurable digital growth.',

  brandPromise:
    'Pulse41 bridges engineering execution and business outcomes—from architecture and build to deployment, security, and ongoing support.',

  operatingPrinciples: [
    {
      principle: 'Business first',
      whatItMeans:
        'Engineering and digital decisions start with the business objective, user workflow, and operational economics.',
    },
    {
      principle: 'Documented delivery',
      whatItMeans:
        'Scope, milestones, acceptance criteria, risks, and change requests are documented and agreed upon in writing.',
    },
    {
      principle: 'Responsible AI',
      whatItMeans:
        'AI systems are scoped to real workflows with access controls, evaluation checks, and human review for material actions.',
    },
    {
      principle: 'Security and privacy by design',
      whatItMeans:
        'Access governance, data minimization, encryption, and third-party risk are addressed from architecture through release.',
    },
    {
      principle: 'Measurable performance',
      whatItMeans:
        'Delivery, operations, and growth programs are tracked against defined KPIs rather than vanity activity metrics.',
    },
    {
      principle: 'Partner-ready execution',
      whatItMeans:
        'We support direct, dedicated-team, joint-delivery, and white-label engagements with clear accountability.',
    },
  ],

  get principles() {
    return this.operatingPrinciples.map((p) => ({
      title: p.principle,
      desc: p.whatItMeans,
    }))
  },

  // US & European Market Delivery Standards
  marketDeliveryStandards: [
    {
      requirement: 'Privacy and data protection',
      response:
        'Data mapping, least-privilege access, retention controls, and readiness support for GDPR, UK GDPR, and applicable US state privacy frameworks.',
    },
    {
      requirement: 'Security engineering',
      response:
        'Secure SDLC practices, role-based access control, secrets management, dependency scanning, and structured release reviews.',
    },
    {
      requirement: 'Accessibility',
      response:
        'WCAG-aware interface design and testing for public websites, portals, and web applications where included in scope.',
    },
    {
      requirement: 'Commercial clarity',
      response:
        'Defined SOW, milestones, acceptance criteria, change control, IP assignment terms, confidentiality, and support boundaries.',
    },
    {
      requirement: 'Time-zone alignment',
      response:
        'Structured working overlap windows for US, UK, and European teams with documented sprint updates and escalation paths.',
    },
    {
      requirement: 'Localization',
      response:
        'Market-specific copy, currency, tax, and regional workflow configuration subject to qualified client review.',
    },
    {
      requirement: 'Data residency and hosting',
      response:
        'Client-approved cloud hosting regions, sub-processor transparency, backup policies, and access controls.',
    },
    {
      requirement: 'Marketing governance',
      response:
        'Consent-aware analytics, unsubscribe handling, cookie controls, and transparent campaign approval workflows.',
    },
  ],

  legalBoundaries: [
    'Pulse41 does not guarantee search engine rankings, third-party platform approvals, viral reach, or fixed advertising outcomes.',
    'Pulse41 supports technical security controls, documentation, and readiness activities. Formal legal advice, statutory audits, regulated certifications, and licensed penetration testing are conducted by appropriately qualified independent parties where required.',
    'Solution names represent configurable implementation packages. Final scope, integrations, hosting, timeline, and pricing are confirmed per client engagement.',
    'All commercial commitments are established exclusively through a mutually executed agreement and signed Statement of Work (SOW).',
  ],
}
