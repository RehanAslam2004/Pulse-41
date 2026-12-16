'use client'

import Link from 'next/link'
import HelixRibbonHero, { type HelixProject } from '@/components/ui/helix-ribbon-hero'
import { PulseLogo } from '@/components/brand/PulseLogo'
import {
  AboutEditorialShowcase,
  type EditorialSlide,
} from '@/components/ui/about-editorial-showcase'
import { AboutServicesHeading } from '@/components/about/AboutServicesHeading'
import { TimelineBlock01 } from '@/components/ui/timeline-01'
import type { TimelineItem } from '@/components/ui/timeline-01-utils/timeline'
import { FounderSpotlight } from '@/components/ui/founder-spotlight'
import HorizontalTimeline, { type JourneyItem } from '@/components/ui/timeline'
import { AboutGovernanceStack } from '@/components/about/AboutGovernanceStack'
import { company } from '@/content/company'
import { services } from '@/content/services'
import { ArrowRight, Download } from 'lucide-react'

const PDF_DOWNLOAD_HREF = '/api/company-profile-pdf'

/* ── Editorial Capability Photography (Unsplash, CSP-compliant) ──────── */
const DIVISION_MEDIA: Record<string, string> = {
  'software-development':
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  'ai-automation':
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'digital-marketing':
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'call-center':
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  'business-development':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  'international-trade':
    'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
}

const HERO_RIBBON_PROJECTS: HelixProject[] = services.slice(0, 6).map((svc) => ({
  src:
    DIVISION_MEDIA[svc.slug] ||
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
  title: svc.title,
  href: `/services/${svc.slug}`,
}))

/* ── Who We Are, Vision, Mission & 5 Core Strengths (Zero AI Hyphens) ── */
const ABOUT_EDITORIAL_SLIDES: EditorialSlide[] = [
  {
    category: 'Who We Are',
    statement:
      'Pulse41 is a US focused technology and business solutions company combining software engineering, applied AI, digital marketing, and operational delivery under one organization.',
    title: 'US Presence & Global Delivery',
    subtitle: 'Frisco, Texas commercial presence backed by dedicated teams in Pakistan',
  },
  {
    category: 'Our Vision',
    statement:
      'To become a trusted international technology and business solutions partner, helping organizations grow, innovate, and compete through reliable systems and skilled teams.',
    title: 'Long Term Partnership',
    subtitle: 'Built for US small and midsize businesses and international organizations',
  },
  {
    category: 'Our Mission',
    statement:
      'To equip businesses with dependable software, practical AI automation, structured business development, and operational support that deliver measurable commercial value.',
    title: 'Practical Execution',
    subtitle: 'Clear written scope, accountable teams, and lasting results',
  },
  {
    category: 'US Market Experience',
    statement:
      'Years of collective experience serving US companies gives our teams direct familiarity with American business standards, communication expectations, and commercial workflows.',
    title: 'Core Strength 01',
    subtitle: 'Aligned with US business hours and customer expectations',
  },
  {
    category: 'Technical Expertise',
    statement:
      'Experienced engineers building custom websites, web and mobile applications, AI voice receptionists, CRM integrations, cloud infrastructure, and executive analytics.',
    title: 'Core Strength 02',
    subtitle: 'Full lifecycle software engineering and applied AI automation',
  },
  {
    category: 'Sales & Business Development',
    statement:
      'Structured B2B lead generation, outbound calling, appointment setting, customer support, and account follow up designed to build consistent sales pipelines.',
    title: 'Core Strength 03',
    subtitle: 'Dedicated sales development and call center operations',
  },
  {
    category: 'Global Operations',
    statement:
      'Our Frisco, Texas office works directly with technical, marketing, and call center teams in Pakistan to provide flexible capacity and responsive service delivery.',
    title: 'Core Strength 04',
    subtitle: 'Coordinated US leadership with scalable offshore delivery',
  },
  {
    category: 'Business Focused Approach',
    statement:
      'Every project begins with your commercial goals. We recommend practical technology and operational structures tailored to real business needs rather than unnecessary complexity.',
    title: 'Core Strength 05',
    subtitle: 'Commercial clarity and documented accountability from day one',
  },
]

/* ── Core Business Divisions Timeline (No Division Badges) ──────────── */
const DIVISION_TIMELINE_ITEMS: TimelineItem[] = services.slice(0, 6).map((svc) => ({
  title: svc.title,
  description: svc.description,
  image:
    DIVISION_MEDIA[svc.slug] ||
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
  highlights: svc.coreCapabilities.slice(0, 3),
  href: `/services/${svc.slug}`,
}))

/* ── Why Choose Pulse41 (Landing Page Horizontal Rail Format) ───────── */
const WHY_CHOOSE_TOP: JourneyItem[] = [
  {
    id: 'why-01',
    stepNumber: '01',
    stepTitle: 'US Market Familiarity',
    content:
      'Years of collective experience serving US businesses, with clear English communication and American commercial standards.',
  },
  {
    id: 'why-03',
    stepNumber: '03',
    stepTitle: 'One Unified Partner',
    content:
      'Software development, AI automation, digital marketing, call center operations, and B2B sales under one accountable roof.',
  },
  {
    id: 'why-05',
    stepNumber: '05',
    stepTitle: 'Written Accountability',
    content:
      'Clear project scope, milestones, flexible engagement models, and long term commitment backed by documented agreements.',
  },
]

const WHY_CHOOSE_BOTTOM: JourneyItem[] = [
  {
    id: 'why-02',
    stepNumber: '02',
    stepTitle: 'Skilled Technical Teams',
    content:
      'Dedicated software engineers, AI specialists, digital marketers, and sales representatives focused on practical outcomes.',
  },
  {
    id: 'why-04',
    stepNumber: '04',
    stepTitle: 'Global Delivery Model',
    content:
      'A US business presence in Frisco, Texas supported by flexible, cost effective technical and operational teams in Pakistan.',
  },
]

export function AboutPageClient() {
  return (
    <div className="bg-white text-[#1E293B] selection:bg-[#3B82F6]/20">
      {/* ── 1. HELIX RIBBON HERO (OFFICIAL PULSE41 LOGO IN EMBLEM SLOT) ─ */}
      <HelixRibbonHero
        greeting="Welcome to"
        name="Pulse41"
        portraitNode={
          <div className="w-full h-full flex items-center justify-center px-5 py-4 bg-[#0F172A]">
            <PulseLogo
              dark
              primaryColor="#F8FAFC"
              accentColor="#3B82F6"
              className="w-full h-auto"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        }
        projects={HERO_RIBBON_PROJECTS}
        count="( US & INTERNATIONAL )"
        bio="We combine US market experience, technical expertise, and global operational capabilities to help businesses grow, innovate, and scale."
        scrollHint="Scroll to explore"
        downloadCta={{
          label: 'Download Company Profile (PDF)',
          href: PDF_DOWNLOAD_HREF,
          filename: 'Pulse41-Company-Profile.pdf',
        }}
        background="#1E293B"
        foreground="#F8FAFC"
        accent="#3B82F6"
        screens={3.5}
      />

      {/* ── 2. WHO WE ARE, VISION, MISSION & CORE STRENGTHS ──────────── */}
      <AboutEditorialShowcase slides={ABOUT_EDITORIAL_SLIDES} />

      {/* ── 3. ANIMATED "OUR SERVICES" HEADING + DIRECT TIMELINE ─────── */}
      <AboutServicesHeading />
      <TimelineBlock01 items={DIVISION_TIMELINE_ITEMS} />

      {/* ── 4. FOUNDER & LEADERSHIP SPOTLIGHT ────────────────────────── */}
      <FounderSpotlight
        name={company.founder.name}
        role={company.founder.role}
        bio={company.founder.bio}
        disclaimer="Founder background represents professional experience prior to establishing Pulse41 and is presented separately from Pulse41 company history."
        imageSrc={company.founder.photo}
        imageAlt="Kashif Hussain, Founder of Pulse41"
        overlayText={{ part1: 'Kashif', part2: 'Hussain.' }}
      />

      {/* ── 5. WHY CHOOSE PULSE41 (LANDING PAGE RAIL TIMELINE) ───────── */}
      <HorizontalTimeline
        title="Why Choose Pulse41"
        subtitle=""
        periodLabel="FIVE REASONS TO PARTNER"
        topData={WHY_CHOOSE_TOP}
        bottomData={WHY_CHOOSE_BOTTOM}
      />

      {/* ── 6. OPERATIONAL STANDARDS & COMMERCIAL GOVERNANCE (STACK) ─── */}
      <AboutGovernanceStack />

      {/* ── 7. EXECUTIVE CLOSING CTA + 1-CLICK PDF DOWNLOAD ──────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#1E293B] text-[#F8FAFC]">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#93C5FD] mb-2.5">
              PARTNER WITH PULSE41
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] mb-2.5 leading-snug">
              Ready to discuss software, AI automation, or dedicated operations?
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed m-0">
              Download our complete company profile or speak directly with our US and Pakistan delivery team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors no-underline"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={PDF_DOWNLOAD_HREF}
              download="Pulse41-Company-Profile.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#1E293B] font-semibold text-sm transition-colors no-underline"
            >
              <Download className="w-4 h-4 text-[#3B82F6]" />
              <span>Download Company Profile (PDF)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
