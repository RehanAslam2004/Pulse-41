-- ============================================================================
-- Migration 004: Projects Portfolio (Project Types + 5 Demonstrations)
--                & 9 Business Divisions Alignment
-- Apply this file manually to your production Supabase SQL Editor when ready.
-- ============================================================================

-- 1. Extend case_studies table for Projects portfolio labeling
ALTER TABLE public.case_studies
  ADD COLUMN IF NOT EXISTS project_type text NOT NULL DEFAULT 'demonstration'
    CHECK (project_type IN ('client-project', 'previous-work', 'founder-experience', 'team-experience', 'demonstration')),
  ADD COLUMN IF NOT EXISTS approach text,
  ADD COLUMN IF NOT EXISTS division text,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'in-development'
    CHECK (status IN ('available', 'in-development'));

-- 2. Unpublish the 4 retired fictional industry blueprints
UPDATE public.case_studies
SET is_published = false
WHERE slug IN (
  'digital-commerce-inventory-engine',
  'automated-risk-intelligence-dashboard',
  'enterprise-learning-assessment-platform',
  'secure-patient-services-portal-app'
);

-- 3. Upsert the 5 initial demonstration projects (labeled In Development)
INSERT INTO public.case_studies (
  slug, title, tag, industry, project_type, division, status,
  challenge, approach, solution_text, result, tech_stack, cover_image_url,
  is_featured, is_published, sort_order
)
VALUES
  (
    'ai-business-receptionist',
    'AI-Powered Business Receptionist',
    'AI',
    'AI & Business Automation',
    'demonstration',
    'ai-automation',
    'in-development',
    'Growing US service businesses frequently miss inbound calls during busy periods or after business hours, leading to lost inquiries and slow customer response times.',
    'Built around natural conversational call handling, structured business FAQ grounding, smart call routing rules, and instant CRM inquiry logging with human escalation paths.',
    'A configurable AI receptionist workflow capable of greeting callers, answering standard service questions, capturing lead details, and forwarding urgent requests to live staff.',
    'Demonstration project currently in development to showcase Pulse41 inbound AI call-handling capabilities.',
    ARRAY['Voice AI', 'LLM Routing', 'Telephony / SIP', 'CRM Webhooks', 'Node.js'],
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop&q=80',
    true, true, 1
  ),
  (
    'ai-voice-agent-appointment-booking',
    'AI Voice Agent for Appointment Booking',
    'AI',
    'AI & Business Automation',
    'demonstration',
    'ai-automation',
    'in-development',
    'Appointment-driven businesses spend significant staff hours playing phone tag to schedule, confirm, and reschedule client consultations.',
    'Combines low-latency voice synthesis, real-time calendar availability checks, structured qualification prompts, and automated SMS/email follow-up triggers.',
    'An end-to-end voice scheduling workflow that books appointments directly into a business calendar and updates the CRM pipeline automatically.',
    'Demonstration project currently in development to illustrate automated voice scheduling for US service businesses.',
    ARRAY['Voice AI', 'Calendar APIs', 'Webhooks', 'TypeScript', 'PostgreSQL'],
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80',
    false, true, 2
  ),
  (
    'modern-business-website',
    'Modern Business Website',
    'WEB',
    'Technology & Software Development',
    'demonstration',
    'software-development',
    'in-development',
    'Many small and mid-sized businesses rely on slow, outdated websites that fail to communicate credibility on mobile devices or convert search visitors into inquiries.',
    'Engineered with modern server-rendered web architecture, semantic SEO metadata, accessible UI components, and clean consultation forms routed directly into CRM workflows.',
    'A responsive, fast-loading business web platform designed for clarity, local search readiness, and straightforward content management.',
    'Demonstration project currently in development to illustrate Pulse41 modern web design and engineering standards.',
    ARRAY['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SEO Schema'],
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    false, true, 3
  ),
  (
    'crm-business-workflow-automation',
    'CRM & Business Workflow Automation',
    'SOFTWARE',
    'AI & Business Automation',
    'demonstration',
    'ai-automation',
    'in-development',
    'Sales and operations teams lose time copying lead details across spreadsheets, email inboxes, CRMs, and invoicing tools, resulting in missed follow-ups.',
    'Maps the full lead-to-onboarding workflow, connects system APIs with reliable webhooks, and builds rule-based routing, task creation, and pipeline reporting.',
    'An automated CRM and operations pipeline that captures incoming leads, assigns owners, sends timely follow-ups, and surfaces pipeline status in one view.',
    'Demonstration project currently in development to showcase practical business process automation.',
    ARRAY['CRM APIs', 'Workflow Engine', 'Node.js', 'PostgreSQL', 'REST Webhooks'],
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
    false, true, 4
  ),
  (
    'lead-generation-sales-process-demo',
    'Business Lead Generation & Sales Process',
    'SALES',
    'Business Development & Sales Solutions',
    'demonstration',
    'business-development',
    'in-development',
    'Organizations entering new US or international markets often struggle to maintain consistent outbound prospecting without a structured script framework and CRM cadence.',
    'Combines target account research, decision-maker verification, coordinated phone/email/LinkedIn outreach sequences, and clear appointment handoff criteria.',
    'A repeatable B2B lead generation and appointment-setting operating model backed by transparent weekly reporting and CRM visibility.',
    'Demonstration project currently in development to show how Pulse41 structures B2B sales development operations.',
    ARRAY['CRM Pipeline', 'Outbound Dialer', 'Prospect Research', 'Reporting Dashboards'],
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&auto=format&fit=crop&q=80',
    false, true, 5
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  tag = EXCLUDED.tag,
  industry = EXCLUDED.industry,
  project_type = EXCLUDED.project_type,
  division = EXCLUDED.division,
  status = EXCLUDED.status,
  challenge = EXCLUDED.challenge,
  approach = EXCLUDED.approach,
  solution_text = EXCLUDED.solution_text,
  result = EXCLUDED.result,
  tech_stack = EXCLUDED.tech_stack,
  cover_image_url = EXCLUDED.cover_image_url,
  is_featured = EXCLUDED.is_featured,
  is_published = EXCLUDED.is_published,
  sort_order = EXCLUDED.sort_order;

-- 4. Deactivate retired service slugs and upsert the 9 business divisions
UPDATE public.services
SET is_active = false
WHERE slug IN (
  'software-engineering',
  'cloud-devops',
  'cybersecurity',
  'managed-it',
  'consulting-assurance'
);

INSERT INTO public.services (
  num, slug, title, tagline, typical_outcomes, description,
  core_capabilities, capabilities, color, is_active, sort_order
)
VALUES
  (
    '01', 'software-development', 'Technology & Software Development',
    'Modern websites, custom business software, mobile apps, and system integrations.',
    'Reliable digital products, connected business systems, and maintainable software',
    'We develop modern digital products and technology solutions that help businesses establish, operate, and expand their digital infrastructure.',
    ARRAY['Corporate & custom website development', 'WordPress & e-commerce websites', 'Custom web & business software applications', 'iOS, Android & cross-platform mobile apps', 'CRM implementation & third-party API integrations', 'UI/UX wireframing, prototyping & product design'],
    ARRAY['Corporate & custom website development', 'WordPress & e-commerce websites', 'Custom web & business software applications', 'iOS, Android & cross-platform mobile apps', 'CRM implementation & third-party API integrations', 'UI/UX wireframing, prototyping & product design'],
    '#2563EB', true, 1
  ),
  (
    '02', 'ai-automation', 'AI & Business Automation',
    'AI voice agents, virtual receptionists, customer support, and workflow automation.',
    'Faster customer response, lower manual overhead, and connected operational workflows',
    'We help businesses apply artificial intelligence and workflow automation to improve customer communication, streamline operations, and reduce repetitive manual work.',
    ARRAY['AI-powered voice agents & virtual receptionists', 'Inbound & outbound AI call handling', 'Automated appointment scheduling & lead qualification', 'Website AI chatbots & customer support assistants', 'CRM workflow & lead management automation', 'Custom AI assistants & document processing'],
    ARRAY['AI-powered voice agents & virtual receptionists', 'Inbound & outbound AI call handling', 'Automated appointment scheduling & lead qualification', 'Website AI chatbots & customer support assistants', 'CRM workflow & lead management automation', 'Custom AI assistants & document processing'],
    '#3B82F6', true, 2
  ),
  (
    '03', 'digital-marketing', 'Digital Marketing & Online Growth',
    'Search visibility, local SEO, paid advertising, and conversion-focused growth.',
    'Stronger local and organic visibility, qualified inbound leads, and measurable campaign tracking',
    'We help businesses strengthen their online presence, improve search visibility, and generate qualified opportunities through structured digital marketing.',
    ARRAY['Technical, on-page & off-page SEO', 'Local SEO & Google Business Profile optimization', 'Google Ads & Performance Max management', 'Online reputation & review management', 'Landing page & conversion rate optimization', 'Analytics, conversion tracking & reporting'],
    ARRAY['Technical, on-page & off-page SEO', 'Local SEO & Google Business Profile optimization', 'Google Ads & Performance Max management', 'Online reputation & review management', 'Landing page & conversion rate optimization', 'Analytics, conversion tracking & reporting'],
    '#0EA5E9', true, 3
  ),
  (
    '04', 'call-center', 'Call Center & Outsourced Operations',
    'Dedicated customer support, inbound and outbound calling, and remote operational teams.',
    'Responsive customer support, consistent outreach capacity, and scalable remote operations',
    'Pulse41 provides dedicated business communication, customer support, and sales development resources to companies expanding operations without building every function internally.',
    ARRAY['Inbound customer support & inquiry handling', 'Outbound B2B cold calling & prospecting', 'Appointment scheduling & call routing', 'Dedicated sales development representatives (SDRs)', 'Customer onboarding, retention & renewal calls', 'Dedicated remote customer & back-office teams'],
    ARRAY['Inbound customer support & inquiry handling', 'Outbound B2B cold calling & prospecting', 'Appointment scheduling & call routing', 'Dedicated sales development representatives (SDRs)', 'Customer onboarding, retention & renewal calls', 'Dedicated remote customer & back-office teams'],
    '#6366F1', true, 4
  ),
  (
    '05', 'business-development', 'Business Development & Sales Solutions',
    'Structured B2B lead generation, multi-channel outbound sales, and pipeline growth.',
    'Consistent B2B prospect pipelines, qualified meetings, and repeatable sales operations',
    'Beyond traditional call center services, we help businesses build structured sales operations, reach decision-makers, and create consistent commercial opportunities.',
    ARRAY['Target market & ideal customer profiling (ICP)', 'B2B prospect research & decision-maker lists', 'Multi-channel cold calling, email & LinkedIn outreach', 'Appointment setting & pipeline management', 'Sales scripts, call frameworks & CRM workflows', 'New market research & partnership development'],
    ARRAY['Target market & ideal customer profiling (ICP)', 'B2B prospect research & decision-maker lists', 'Multi-channel cold calling, email & LinkedIn outreach', 'Appointment setting & pipeline management', 'Sales scripts, call frameworks & CRM workflows', 'New market research & partnership development'],
    '#0D9488', true, 5
  ),
  (
    '06', 'international-trade', 'International Trade & Export Development',
    'Connecting Pakistani manufacturers and exporters with US and international B2B buyers.',
    'Structured international buyer outreach, qualified trade introductions, and export pipeline development',
    'Pulse41 connects established Pakistani manufacturers and exporters with potential buyers in the United States and international markets through structured B2B outreach and commercial coordination.',
    ARRAY['Manufacturer identification & capability review', 'US & international buyer and distributor research', 'B2B prospect database development', 'Cold calling, email & LinkedIn buyer outreach', 'Manufacturer-buyer introductions & follow-up', 'Flexible commercial partnership models'],
    ARRAY['Manufacturer identification & capability review', 'US & international buyer and distributor research', 'B2B prospect database development', 'Cold calling, email & LinkedIn buyer outreach', 'Manufacturer-buyer introductions & follow-up', 'Flexible commercial partnership models'],
    '#D97706', true, 6
  ),
  (
    '07', 'technology-consulting', 'Technology Consulting & Digital Transformation',
    'Practical technology strategy, workflow digitization, and system modernization.',
    'Clear technical roadmaps, streamlined workflows, and practical software adoption',
    'We help organizations evaluate their technology requirements, modernize manual workflows, and plan practical digital improvements tied to measurable business goals.',
    ARRAY['Technology strategy & infrastructure planning', 'Software selection & vendor evaluation', 'Business technology & workflow assessments', 'Legacy system modernization planning', 'Process digitization & CRM adoption', 'Automation opportunity mapping'],
    ARRAY['Technology strategy & infrastructure planning', 'Software selection & vendor evaluation', 'Business technology & workflow assessments', 'Legacy system modernization planning', 'Process digitization & CRM adoption', 'Automation opportunity mapping'],
    '#4F46E5', true, 7
  ),
  (
    '08', 'cloud-cybersecurity', 'Cloud & Cybersecurity',
    'Reliable cloud infrastructure, CI/CD release automation, and practical security controls.',
    'Higher system availability, controlled access governance, and resilient cloud operations',
    'We build and maintain cloud infrastructure, deployment pipelines, and application security controls that keep business systems reliable, monitored, and protected.',
    ARRAY['Cloud architecture & migration planning (AWS / Azure)', 'Containers, serverless & Infrastructure as Code', 'CI/CD automation & release controls', 'Identity, access management & secrets governance', 'Application security reviews & vulnerability scans', 'Backup verification & recovery planning'],
    ARRAY['Cloud architecture & migration planning (AWS / Azure)', 'Containers, serverless & Infrastructure as Code', 'CI/CD automation & release controls', 'Identity, access management & secrets governance', 'Application security reviews & vulnerability scans', 'Backup verification & recovery planning'],
    '#0284C7', true, 8
  ),
  (
    '09', 'data-analytics', 'Data & Analytics',
    'Connected data pipelines, executive dashboards, and clear operational reporting.',
    'Trusted KPI visibility, automated reporting, and analytics-ready business data',
    'We consolidate disconnected spreadsheets, CRMs, and business databases into structured reporting pipelines and executive dashboards that support confident decision-making.',
    ARRAY['Data consolidation & ETL/ELT pipelines', 'Executive KPI dashboards & reporting', 'CRM & operational database synchronization', 'Automated recurring management reports', 'Data cleansing & quality validation', 'Analytics-ready foundations for AI workflows'],
    ARRAY['Data consolidation & ETL/ELT pipelines', 'Executive KPI dashboards & reporting', 'CRM & operational database synchronization', 'Automated recurring management reports', 'Data cleansing & quality validation', 'Analytics-ready foundations for AI workflows'],
    '#0891B2', true, 9
  )
ON CONFLICT (slug) DO UPDATE SET
  num = EXCLUDED.num,
  title = EXCLUDED.title,
  tagline = EXCLUDED.tagline,
  typical_outcomes = EXCLUDED.typical_outcomes,
  description = EXCLUDED.description,
  core_capabilities = EXCLUDED.core_capabilities,
  capabilities = EXCLUDED.capabilities,
  color = EXCLUDED.color,
  is_active = EXCLUDED.is_active,
  sort_order = EXCLUDED.sort_order;
