/* ── Pulse41 Service Taxonomy — 9 Business Divisions ─────────────────── */
/* Aligned to the Pulse41 Company Profile & Services Portfolio brief    */
/* (7 core brief divisions + Cloud & Cybersecurity + Data & Analytics). */

export interface ServiceAreaDetail {
  area: string
  services: string
}

export interface ServicePractice {
  num: string
  title: string
  slug: string
  tagline: string
  typicalOutcomes: string
  description: string
  coreCapabilities: string[]
  capabilities: string[]
  detailedAreas?: ServiceAreaDetail[]
  controlFramework?: string[]
  color: string
}

interface ServicePracticeRaw extends Omit<ServicePractice, 'capabilities'> {
  capabilities?: string[]
}

const rawServices: ServicePracticeRaw[] = [
  {
    num: '01',
    title: 'Technology & Software Development',
    slug: 'software-development',
    tagline: 'Modern websites, custom business software, mobile apps, and system integrations.',
    typicalOutcomes: 'Reliable digital products, connected business systems, and maintainable software',
    description:
      'We develop modern digital products and technology solutions that help businesses establish, operate, and expand their digital infrastructure.',
    coreCapabilities: [
      'Corporate & custom website development',
      'WordPress & e-commerce websites',
      'Custom web & business software applications',
      'Customer portals, dashboards & internal tools',
      'iOS, Android & cross-platform mobile apps',
      'CRM implementation & third-party API integrations',
      'UI/UX wireframing, prototyping & product design',
      'Ongoing website & software maintenance',
    ],
    detailedAreas: [
      {
        area: 'Website Design & Development',
        services:
          'Corporate and business website development, custom website design, WordPress development, e-commerce websites, landing pages, website redesign and modernization, performance optimization, and ongoing maintenance.',
      },
      {
        area: 'Custom Software Development',
        services:
          'Custom business applications, web-based software solutions, business management systems, customer portals and dashboards, internal business tools, database-driven applications, and API development.',
      },
      {
        area: 'Mobile Application Development',
        services:
          'iOS application development, Android application development, cross-platform mobile applications, business and customer-facing apps, and mobile app maintenance and support.',
      },
      {
        area: 'CRM & System Integrations',
        services:
          'CRM implementation and customization, third-party software integrations, API integrations, business system connectivity, data synchronization, and workflow integrations.',
      },
      {
        area: 'UI/UX & Product Design',
        services:
          'User interface design, user experience design, website wireframing and prototyping, application interface design, and product usability improvements.',
      },
    ],
    color: '#2563EB',
  },
  {
    num: '02',
    title: 'AI & Business Automation',
    slug: 'ai-automation',
    tagline: 'AI voice agents, virtual receptionists, customer support, and workflow automation.',
    typicalOutcomes: 'Faster customer response, lower manual overhead, and connected operational workflows',
    description:
      'We help businesses apply artificial intelligence and workflow automation to improve customer communication, streamline operations, and reduce repetitive manual work.',
    coreCapabilities: [
      'AI-powered voice agents & virtual receptionists',
      'Inbound & outbound AI call handling',
      'Automated appointment scheduling & lead qualification',
      'Website AI chatbots & customer support assistants',
      'CRM workflow & lead management automation',
      'Custom AI assistants & knowledge systems',
      'Document processing & data extraction automation',
      'AI integration into existing business software',
    ],
    detailedAreas: [
      {
        area: 'AI Voice Agents & Virtual Receptionists',
        services:
          'AI-powered business receptionists, inbound AI call handling, outbound AI calling solutions, appointment scheduling, lead qualification, customer inquiry handling, automated call routing, and follow-up automation.',
      },
      {
        area: 'AI Customer Support Solutions',
        services:
          'AI-powered customer support assistants, website AI chatbots, automated customer inquiry management, FAQ automation, customer communication systems, and AI-assisted support workflows.',
      },
      {
        area: 'Business Process Automation',
        services:
          'Automated lead management, CRM workflow automation, appointment and scheduling automation, automated notifications and follow-ups, data processing automation, and multi-system workflow integration.',
      },
      {
        area: 'AI-Powered Business Solutions',
        services:
          'Custom AI assistants, AI-powered knowledge systems, document processing automation, business intelligence applications, AI integration into existing software, and custom AI workflow development.',
      },
    ],
    controlFramework: [
      'Data minimization and role-based access controls',
      'Security-aware architecture and system integration',
      'Human review and escalation for high-impact actions',
      'Ongoing prompt, accuracy, and call-flow monitoring',
    ],
    color: '#3B82F6',
  },
  {
    num: '03',
    title: 'Digital Marketing & Online Growth',
    slug: 'digital-marketing',
    tagline: 'Search visibility, local SEO, paid advertising, and conversion-focused growth.',
    typicalOutcomes: 'Stronger local and organic visibility, qualified inbound leads, and measurable campaign tracking',
    description:
      'We help businesses strengthen their online presence, improve search visibility, and generate qualified opportunities through structured digital marketing.',
    coreCapabilities: [
      'Technical, on-page & off-page SEO',
      'Local SEO & Google Business Profile optimization',
      'Google Ads & Performance Max management',
      'Online reputation & review management',
      'Landing page & conversion rate optimization',
      'Keyword research, competitor & SEO audits',
      'Multi-location local search visibility',
      'Analytics, conversion tracking & reporting',
    ],
    detailedAreas: [
      {
        area: 'Search Engine Optimization (SEO)',
        services:
          'Technical SEO, on-page and off-page SEO, keyword research, competitor analysis, content optimization, website SEO audits, and local search optimization.',
      },
      {
        area: 'Local SEO & Google Business Profile',
        services:
          'Google Business Profile setup and optimization, local search visibility improvement, local keyword targeting, business listing management, citation building, local reputation management, and multi-location local SEO.',
      },
      {
        area: 'Google Ads & Paid Advertising',
        services:
          'Google Ads campaign setup, search advertising, display advertising, Performance Max campaigns, campaign optimization, conversion tracking, landing page recommendations, and performance reporting.',
      },
      {
        area: 'Online Reputation Management',
        services:
          'Review monitoring, review generation strategies, customer feedback management, reputation improvement strategies, review response management, and online brand monitoring.',
      },
      {
        area: 'Website & Conversion Optimization',
        services:
          'Landing page optimization, conversion rate optimization, user experience improvements, lead generation funnel optimization, analytics and tracking, and performance monitoring.',
      },
    ],
    color: '#0EA5E9',
  },
  {
    num: '04',
    title: 'Call Center & Outsourced Operations',
    slug: 'call-center',
    tagline: 'Dedicated customer support, inbound and outbound calling, and remote operational teams.',
    typicalOutcomes: 'Responsive customer support, consistent outreach capacity, and scalable remote operations',
    description:
      'Pulse41 provides dedicated business communication, customer support, and sales development resources to companies expanding operations without building every function internally.',
    coreCapabilities: [
      'Inbound customer support & inquiry handling',
      'Appointment scheduling & call routing',
      'Outbound B2B cold calling & prospecting',
      'Lead qualification & appointment setting',
      'Dedicated sales development representatives (SDRs)',
      'Customer onboarding, retention & renewal calls',
      'Virtual sales & customer support teams',
      'Back-office operational & IT support',
    ],
    detailedAreas: [
      {
        area: 'Inbound Call Center Services',
        services:
          'Inbound customer support, customer inquiry handling, appointment scheduling, call routing and management, order and service inquiry handling, customer follow-ups, and general business communication support.',
      },
      {
        area: 'Outbound Call Center Services',
        services:
          'B2B cold calling, lead generation campaigns, prospect qualification, appointment setting, sales outreach, customer follow-up campaigns, market research calls, and business development campaigns.',
      },
      {
        area: 'Sales Development Services',
        services:
          'Dedicated sales development representatives, prospect research, lead qualification, appointment generation, sales pipeline development, CRM management, follow-up nurturing, and campaign reporting.',
      },
      {
        area: 'Customer Success & Retention',
        services:
          'Customer onboarding support, customer follow-up, customer satisfaction calls, retention campaigns, renewal reminders, upselling and cross-selling support, and relationship management.',
      },
      {
        area: 'Dedicated Remote Teams',
        services:
          'Dedicated customer support teams, virtual sales teams, lead generation teams, appointment setting teams, back-office operational support, and customized outsourced departments.',
      },
    ],
    color: '#6366F1',
  },
  {
    num: '05',
    title: 'Business Development & Sales Solutions',
    slug: 'business-development',
    tagline: 'Structured B2B lead generation, multi-channel outbound sales, and pipeline growth.',
    typicalOutcomes: 'Consistent B2B prospect pipelines, qualified meetings, and repeatable sales operations',
    description:
      'Beyond traditional call center services, we help businesses build structured sales operations, reach decision-makers, and create consistent commercial opportunities.',
    coreCapabilities: [
      'Target market & ideal customer profiling (ICP)',
      'B2B prospect research & decision-maker lists',
      'Multi-channel cold calling, email & LinkedIn outreach',
      'Appointment setting & pipeline management',
      'Dedicated sales representatives & SDR pods',
      'Sales scripts, call frameworks & CRM workflows',
      'New market research & partnership development',
      'Performance monitoring & sales reporting',
    ],
    detailedAreas: [
      {
        area: 'B2B Lead Generation',
        services:
          'Target market research, ideal customer profiling, prospect identification, business database development, decision-maker identification, lead qualification, and targeted outreach campaigns.',
      },
      {
        area: 'Outbound Sales Development',
        services:
          'Cold calling, email outreach, LinkedIn prospecting, multi-channel sales outreach, appointment setting, sales pipeline management, and structured prospect follow-up.',
      },
      {
        area: 'Sales Team Development',
        services:
          'Dedicated sales representatives, sales process development, sales scripts and call frameworks, CRM-based sales management, performance monitoring, sales reporting, and sales operations support.',
      },
      {
        area: 'Business Expansion Support',
        services:
          'Market research, new market identification, business opportunity research, partnership development, international prospecting, and commercial relationship development.',
      },
    ],
    color: '#0D9488',
  },
  {
    num: '06',
    title: 'International Trade & Export Development',
    slug: 'international-trade',
    tagline: 'Connecting Pakistani manufacturers and exporters with US and international B2B buyers.',
    typicalOutcomes: 'Structured international buyer outreach, qualified trade introductions, and export pipeline development',
    description:
      'Pulse41 connects established Pakistani manufacturers and exporters with potential buyers in the United States and international markets through structured B2B outreach and commercial coordination.',
    coreCapabilities: [
      'Manufacturer identification & capability review',
      'Product category & supplier evaluation',
      'US & international buyer and distributor research',
      'B2B prospect database development',
      'Cold calling, email & LinkedIn buyer outreach',
      'Manufacturer-buyer introductions & follow-up',
      'Export inquiry & sales pipeline coordination',
      'Flexible commercial partnership models',
    ],
    detailedAreas: [
      {
        area: 'Manufacturer & Supplier Partnerships',
        services:
          'Identifying established Pakistani manufacturers, manufacturer capability assessment, product category research, supplier evaluation, partnership development, and exclusive category partnerships where mutually agreed.',
      },
      {
        area: 'International Buyer Acquisition',
        services:
          'International market research, buyer identification, B2B prospect database development, importer and distributor research, targeted international outreach, buyer qualification, and appointment setting.',
      },
      {
        area: 'Export Sales Development',
        services:
          'Cold calling international buyers, email-based B2B outreach, LinkedIn business prospecting, product introduction campaigns, buyer follow-up, sales opportunity development, and manufacturer-buyer introductions.',
      },
      {
        area: 'Commercial Relationship Support',
        services:
          'Coordination between manufacturers and overseas buyers, inquiry management, follow-up and communication support, sales pipeline management, and ongoing partnership support.',
      },
    ],
    controlFramework: [
      'Our role is defined explicitly per signed agreement—whether acting as a business development representative, commission-based sales partner, sourcing intermediary, or other commercial arrangement.',
      'Scope, buyer qualification criteria, and commercial terms are documented before outreach begins.',
    ],
    color: '#D97706',
  },
  {
    num: '07',
    title: 'Technology Consulting & Digital Transformation',
    slug: 'technology-consulting',
    tagline: 'Practical technology strategy, workflow digitization, and system modernization.',
    typicalOutcomes: 'Clear technical roadmaps, streamlined workflows, and practical software adoption',
    description:
      'We help organizations evaluate their technology requirements, modernize manual workflows, and plan practical digital improvements tied to measurable business goals.',
    coreCapabilities: [
      'Technology strategy & infrastructure planning',
      'Software selection & vendor evaluation',
      'Business technology & workflow assessments',
      'Legacy system modernization planning',
      'Process digitization & CRM adoption',
      'System integration roadmaps',
      'Repetitive task & automation opportunity mapping',
      'Hands-on implementation guidance',
    ],
    detailedAreas: [
      {
        area: 'Technology Consulting',
        services:
          'Technology strategy, software selection guidance, digital infrastructure planning, business technology assessment, system modernization, and technology implementation planning.',
      },
      {
        area: 'Digital Transformation',
        services:
          'Business process digitization, workflow improvement, automation opportunity identification, CRM adoption, system integration planning, and operational technology improvements.',
      },
      {
        area: 'Business Process Optimization',
        services:
          'Operational workflow assessment, repetitive task identification, automation planning, process improvement, and business system optimization.',
      },
    ],
    color: '#4F46E5',
  },
  {
    num: '08',
    title: 'Cloud & Cybersecurity',
    slug: 'cloud-cybersecurity',
    tagline: 'Reliable cloud infrastructure, CI/CD release automation, and practical security controls.',
    typicalOutcomes: 'Higher system availability, controlled access governance, and resilient cloud operations',
    description:
      'We build and maintain cloud infrastructure, deployment pipelines, and application security controls that keep business systems reliable, monitored, and protected.',
    coreCapabilities: [
      'Cloud architecture & migration planning (AWS / Azure)',
      'Containers, serverless & Infrastructure as Code',
      'CI/CD automation & release controls',
      'Monitoring, logging & cost optimization',
      'Backup verification & recovery planning',
      'Identity, access management & secrets governance',
      'Application security reviews & vulnerability scans',
      'Privacy & security-readiness documentation',
    ],
    detailedAreas: [
      {
        area: 'Cloud & Platform Engineering',
        services:
          'Cloud architecture, migration planning, containerization, Infrastructure as Code, CI/CD pipelines, observability, cost optimization, and backup/recovery workflows.',
      },
      {
        area: 'Application & Cloud Security',
        services:
          'Role-based access control, secrets management, secure SDLC practices, dependency and vulnerability scanning, and coordination with independent specialists where formal penetration testing is required.',
      },
    ],
    controlFramework: [
      'Least-privilege IAM and encrypted secrets management',
      'Structured release reviews and automated backup checks',
      'Independent licensed penetration testing coordinated through vetted third parties when required',
    ],
    color: '#0284C7',
  },
  {
    num: '09',
    title: 'Data & Analytics',
    slug: 'data-analytics',
    tagline: 'Connected data pipelines, executive dashboards, and clear operational reporting.',
    typicalOutcomes: 'Trusted KPI visibility, automated reporting, and analytics-ready business data',
    description:
      'We consolidate disconnected spreadsheets, CRMs, and business databases into structured reporting pipelines and executive dashboards that support confident decision-making.',
    coreCapabilities: [
      'Data consolidation & ETL/ELT pipelines',
      'Executive KPI dashboards & reporting',
      'CRM & operational database synchronization',
      'Automated recurring management reports',
      'Data cleansing & quality validation',
      'Analytics-ready foundations for AI workflows',
    ],
    detailedAreas: [
      {
        area: 'Data Engineering & Integration',
        services:
          'Database consolidation, automated data pipelines, CRM and ERP data sync, cleansing workflows, and structured storage architecture.',
      },
      {
        area: 'Business Intelligence & Reporting',
        services:
          'Executive KPI models, interactive operational dashboards, sales and marketing performance reporting, and automated scheduled summaries.',
      },
    ],
    color: '#0891B2',
  },
]

export const services: ServicePractice[] = rawServices.map((s) => ({
  ...s,
  capabilities: s.capabilities ?? s.coreCapabilities,
}))
