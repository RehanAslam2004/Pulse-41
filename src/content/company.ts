/* ── Pulse41 Corporate Content — Source of Truth ───────────────────── */
/* Standardized American English, US-focused positioning, verified      */
/* operational scope, and gated legal / payment configuration.          */

export type PaymentCardNetwork = 'visa' | 'mastercard' | 'amex' | 'discover'

export const company = {
  name: 'Pulse41',
  legalName: 'Pulse41',
  tagline: 'Technology. AI. Business Growth.',
  edition: 'US & International Edition',
  version: '3.0',
  hq: 'US Presence: Frisco, Texas · Operations: Pakistan',
  email: 'contact@pulse41.com',
  phone: '' as string, // Hidden until official business phone is finalized
  website: 'https://pulse41.com',

  offices: {
    us: {
      label: 'US Office',
      lines: ['5 Cowboys Way, Ste 300', 'Frisco, TX 75034', 'United States'],
      singleLine: '5 Cowboys Way, Ste 300, Frisco, TX 75034',
    },
    operations: {
      label: 'Operations',
      lines: ['Pakistan'], // Street address to be confirmed — not published yet
      singleLine: 'Pakistan',
    },
  },

  /**
   * Legal & payment configuration.
   * mailingAddress is published as the US contact address only.
   * Keep registeredAddress, governingLaw, and enabledCardNetworks empty until
   * LLC formation, legal counsel sign-off, and merchant processor approval are active.
   */
  legalConfig: {
    entityDisplayName: 'Pulse41',
    contactEmail: 'contact@pulse41.com',
    contactPath: '/contact',
    mailingAddress: '5 Cowboys Way, Ste 300, Frisco, TX 75034, United States',
    lastUpdated: 'December 2026',
    registeredAddress: '' as string,
    governingLaw: '' as string,
  },

  paymentMethods: {
    billingSummary: 'Invoice & Bank Transfer (per signed Statement of Work)',
    /** Populate only after merchant processor approval and active card network enablement. */
    enabledCardNetworks: [] as PaymentCardNetwork[],
  },

  /**
   * Canonical 9 business divisions shared across Homepage, Navigation, Services, Contact, and Footer.
   */
  coreServicePillars: [
    {
      label: 'Technology & Software Development',
      shortLabel: 'Software Development',
      slug: 'software-development',
      href: '/services/software-development',
      shortDesc: 'Custom websites, web and mobile apps, business software, CRM integrations, and UI/UX.',
    },
    {
      label: 'AI & Business Automation',
      shortLabel: 'AI & Automation',
      slug: 'ai-automation',
      href: '/services/ai-automation',
      shortDesc: 'AI voice agents, virtual receptionists, customer support assistants, and workflow automation.',
    },
    {
      label: 'Digital Marketing & Online Growth',
      shortLabel: 'Digital Marketing',
      slug: 'digital-marketing',
      href: '/services/digital-marketing',
      shortDesc: 'SEO, local search, Google Business Profile, Google Ads, reputation, and conversion optimization.',
    },
    {
      label: 'Call Center & Outsourced Operations',
      shortLabel: 'Call Center & Ops',
      slug: 'call-center',
      href: '/services/call-center',
      shortDesc: 'Inbound support, outbound calling, sales development, customer retention, and dedicated teams.',
    },
    {
      label: 'Business Development & Sales Solutions',
      shortLabel: 'Business Development',
      slug: 'business-development',
      href: '/services/business-development',
      shortDesc: 'B2B lead generation, outbound sales pipelines, sales team development, and market expansion.',
    },
    {
      label: 'International Trade & Export Development',
      shortLabel: 'International Trade',
      slug: 'international-trade',
      href: '/services/international-trade',
      shortDesc: 'Connecting Pakistani manufacturers and exporters with US and international B2B buyers.',
    },
    {
      label: 'Technology Consulting & Digital Transformation',
      shortLabel: 'Tech Consulting',
      slug: 'technology-consulting',
      href: '/services/technology-consulting',
      shortDesc: 'Technology strategy, system modernization, CRM adoption, and process optimization.',
    },
    {
      label: 'Cloud & Cybersecurity',
      shortLabel: 'Cloud & Security',
      slug: 'cloud-cybersecurity',
      href: '/services/cloud-cybersecurity',
      shortDesc: 'Cloud infrastructure, CI/CD reliability, access controls, vulnerability scans, and monitoring.',
    },
    {
      label: 'Data & Analytics',
      shortLabel: 'Data & Analytics',
      slug: 'data-analytics',
      href: '/services/data-analytics',
      shortDesc: 'Data pipelines, executive dashboards, KPI reporting, and analytics-ready architecture.',
    },
  ],

  // Executive Positioning
  coreMessage:
    'We combine US market experience, technical expertise, and global operational capabilities to help businesses grow, innovate, and scale.',

  primaryRole: 'US-focused technology, AI, and business solutions partner',

  priorityMarkets: [
    'United States (Primary Market)',
    'International B2B Organizations',
    'Pakistani Manufacturers & Exporters',
  ],

  targetMarkets: {
    primary: {
      title: 'Primary Market: United States',
      segments: [
        'Small and medium-sized businesses',
        'Startups and growing organizations',
        'Professional service providers',
        'Local and multi-location businesses',
        'Companies seeking technology and automation',
        'Businesses requiring sales and customer support operations',
      ],
    },
    additional: {
      title: 'Additional Markets: International',
      segments: [
        'Organizations seeking software and technology solutions',
        'International businesses requiring operational support',
        'Pakistani manufacturers and exporters seeking overseas buyers',
        'Cross-border B2B partnerships and opportunities',
      ],
    },
  },

  clientSegments: [
    'Small & Medium Businesses',
    'Startups & Growing Organizations',
    'Professional Service Providers',
    'Local & Multi-Location Businesses',
    'International Organizations',
    'Manufacturers & Exporters',
  ],

  engagementModels: [
    {
      name: 'Project-Based Engagement',
      desc: 'For defined software, website, automation, and technology implementation projects.',
    },
    {
      name: 'Monthly Retainers',
      desc: 'For ongoing SEO, digital marketing, website maintenance, and continuous technology support.',
    },
    {
      name: 'Dedicated Teams',
      desc: 'For organizations requiring dedicated technical, sales, customer support, or operational resources.',
    },
    {
      name: 'Campaign-Based Services',
      desc: 'For targeted lead generation, outbound calling, appointment setting, and international business development.',
    },
    {
      name: 'Consulting & Implementation',
      desc: 'For businesses seeking practical technology guidance paired with hands-on system execution.',
    },
  ],

  deliveryModels: [
    'Project-Based Engagement',
    'Monthly Retainers',
    'Dedicated Teams',
    'Campaign-Based Services',
    'Consulting & Implementation',
  ],

  differentiator:
    'One accountable organization combining US market experience, software engineering, applied AI, digital marketing, and sales operations.',

  overview:
    'Pulse41 is a US-focused technology and business solutions company built on years of collective industry experience serving businesses across the United States. With a US presence in Frisco, Texas and operational capabilities in Pakistan, we bring together software development, AI, digital marketing, sales operations, and international business development under one roof.',

  aboutParagraphs: [
    'Pulse41 brings together practical experience across technology, digital services, business development, sales, and business operations.',
    'Our collective background serving US businesses gives us a direct understanding of American business expectations, communication standards, and operational requirements. Organizations need more than disconnected vendors—they need a dependable partner aligned with their growth objectives.',
    'By combining our US presence in Frisco, Texas with dedicated technical and operational teams in Pakistan, we deliver software development, AI automation, digital marketing, call center operations, and international trade support with flexibility and efficiency.',
  ],

  offshorePositioning:
    'Our operating model pairs a US business presence in Frisco, Texas with skilled technical, sales, and operational resources in Pakistan—giving US and international clients clear communication, US-aligned execution, and scalable delivery capacity.',

  purpose:
    'This site outlines Pulse41’s service divisions, capabilities, and demonstration projects in development. Every client engagement is scoped in writing and established through an approved proposal and signed Statement of Work (SOW).',

  // Vision & Mission
  vision:
    'To become a trusted international technology and business solutions partner, helping organizations grow, innovate, and compete through technology, skilled teams, and intelligent business strategies.',

  mission:
    'To empower businesses with reliable technology, AI-powered solutions, professional business development, and operational support that create measurable value and long-term growth.',

  brandPromise:
    'Your US business growth and technology partner—bringing together the experience, people, and technology that help organizations operate smarter and reach new markets.',

  // 5 Core Strengths
  coreStrengths: [
    {
      title: 'US Market Experience',
      desc: 'Years of collective industry experience working with US businesses, understanding their expectations, communication standards, and commercial environment.',
    },
    {
      title: 'Technical Expertise',
      desc: 'Experienced technical professionals across custom software, web and mobile applications, artificial intelligence, automation, cloud, and analytics.',
    },
    {
      title: 'Sales & Business Development',
      desc: 'Hands-on capabilities in B2B lead generation, outbound sales, appointment setting, customer acquisition, and long-term relationship management.',
    },
    {
      title: 'Global Operations',
      desc: 'A US business presence in Frisco, Texas supported by dedicated technical, call center, and operational resources in Pakistan.',
    },
    {
      title: 'Business-Focused Approach',
      desc: 'We start with clear business objectives and deliver practical solutions tailored to actual operational and revenue requirements.',
    },
  ],

  // 9 Why Choose Pulse41 points
  whyChoose: [
    'Years of collective experience serving the US market',
    'Direct understanding of US business expectations and customer requirements',
    'Experienced technical and software development resources',
    'Strong sales, call center, and business development capabilities',
    'US presence in Frisco, Texas with operational capabilities in Pakistan',
    'Multiple technology and business growth divisions under one organization',
    'Flexible engagement and service delivery models',
    'Focus on quality, transparent communication, and accountability',
    'Commitment to long-term business partnerships',
  ],

  // Founder & Leadership (separate from Pulse41 company history)
  founder: {
    name: 'Kashif Hussain',
    initials: 'KH',
    role: 'Founder',
    photo: '/images/founder/kashif-hussain-portrait.jpg',
    keynotePhoto: '/images/founder/kashif-hussain-keynote.jpg',
    linkedin: '' as string, // Hidden until official LinkedIn URL is provided
    disclaimer:
      'Founder background — represents professional experience prior to establishing Pulse41, presented separately from Pulse41 company history.',
    bio: [
      'Pulse41 is built on Kashif Hussain’s hands-on industry experience across business development, sales, digital marketing, technology services, client acquisition, and business operations.',
      'His professional background includes working with US businesses, building and managing operational teams, developing structured sales operations, and coordinating technology and digital service delivery.',
      'Through Pulse41, he brings technology, business development, and operational capabilities together under one accountable organization serving US and international clients.',
    ],
  },

  operatingPrinciples: [
    {
      principle: 'Business first',
      whatItMeans:
        'Technology and operational decisions start with the client’s business objective, customer workflow, and practical economics.',
    },
    {
      principle: 'Documented delivery',
      whatItMeans:
        'Scope, responsibilities, milestones, acceptance criteria, and change requests are documented clearly in writing.',
    },
    {
      principle: 'Responsible AI',
      whatItMeans:
        'AI voice agents, assistants, and automations are scoped to real workflows with access controls and human oversight.',
    },
    {
      principle: 'Security and privacy by design',
      whatItMeans:
        'Access governance, data minimization, encryption, and third-party risk are addressed from design through deployment.',
    },
    {
      principle: 'Measurable performance',
      whatItMeans:
        'Software, marketing, and outbound campaigns are tracked against clear operational KPIs rather than vanity metrics.',
    },
    {
      principle: 'Partner-ready execution',
      whatItMeans:
        'Flexible project, retainer, campaign, and dedicated-team engagements built for long-term commercial partnerships.',
    },
  ],

  get principles() {
    return this.operatingPrinciples.map((p) => ({
      title: p.principle,
      desc: p.whatItMeans,
    }))
  },

  // US & International Delivery Standards
  marketDeliveryStandards: [
    {
      requirement: 'US business alignment',
      response:
        'Structured US business-hour overlap, clear English communication standards, and practical familiarity with American commercial workflows.',
    },
    {
      requirement: 'Privacy and data protection',
      response:
        'Data mapping, least-privilege access, retention controls, and readiness support for applicable US state privacy frameworks and international requirements.',
    },
    {
      requirement: 'Security engineering',
      response:
        'Secure SDLC practices, role-based access control, secrets management, vulnerability scanning, and structured release reviews.',
    },
    {
      requirement: 'Commercial clarity',
      response:
        'Defined SOW, milestones, acceptance criteria, change control, IP assignment terms, confidentiality, and clear role boundaries.',
    },
    {
      requirement: 'Operational continuity',
      response:
        'Coordinated US client leadership backed by dedicated technical, call center, and back-office operational capacity in Pakistan.',
    },
    {
      requirement: 'Accessibility',
      response:
        'WCAG-aware interface design and testing for public websites, portals, and web applications where included in scope.',
    },
    {
      requirement: 'Data residency and hosting',
      response:
        'Client-approved cloud hosting regions, sub-processor transparency, backup policies, and access controls.',
    },
    {
      requirement: 'Marketing & outreach governance',
      response:
        'Consent-aware analytics, client-approved scripts, opt-out handling, and transparent campaign reporting.',
    },
  ],

  legalBoundaries: [
    'Pulse41 does not guarantee search engine rankings, third-party platform approvals, viral reach, or fixed advertising or sales outcomes.',
    'Pulse41 supports technical security controls, vulnerability scanning, and readiness activities. Formal legal advice, statutory audits, regulated certifications, and licensed penetration testing are conducted by appropriately qualified independent parties where required.',
    'In International Trade & Export engagements, Pulse41’s role (business development representative, commission-based sales partner, sourcing intermediary, or other commercial arrangement) is explicitly defined per signed agreement.',
    'All commercial commitments are established exclusively through a mutually executed agreement and signed Statement of Work (SOW).',
  ],
}
