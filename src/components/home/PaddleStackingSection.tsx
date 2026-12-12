'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe2,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  FileCheck2,
  CheckCircle2,
  Bot,
} from 'lucide-react'

interface VisualRow {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string
  detail: string
}

interface SlideItem {
  id: string
  category: string
  title: string
  description: string
  highlight: string
  ctaText: string
  ctaHref: string
  panelTitle: string
  rows: VisualRow[]
}

const slides: SlideItem[] = [
  {
    id: 'us-market-experience',
    category: 'Core Strength 01',
    title: 'US Market Experience',
    description:
      'Years of collective industry experience working with US businesses—understanding American customer expectations, communication standards, and day-to-day commercial realities.',
    highlight: 'Practical familiarity with US SMBs, startups, professional services, and multi-location businesses.',
    ctaText: 'About Pulse41',
    ctaHref: '/about',
    panelTitle: 'US Business Alignment',
    rows: [
      {
        icon: Globe2,
        label: 'US Presence',
        detail: 'Direct commercial presence in Frisco, Texas',
      },
      {
        icon: CheckCircle2,
        label: 'Communication Standards',
        detail: 'Clear reporting aligned with US business hours',
      },
      {
        icon: FileCheck2,
        label: 'Written Accountability',
        detail: 'Defined scope, milestones, and expectations in writing',
      },
    ],
  },
  {
    id: 'technical-expertise',
    category: 'Core Strength 02',
    title: 'Technical Expertise',
    description:
      'Experienced technical professionals delivering custom websites, web and mobile applications, AI voice agents, CRM integrations, cloud platforms, and analytics.',
    highlight: 'Modern software engineering paired with practical AI and workflow automation.',
    ctaText: 'Explore Services',
    ctaHref: '/services/software-development',
    panelTitle: 'Software, AI & Cloud Delivery',
    rows: [
      {
        icon: Code2,
        label: 'Web, Mobile & Software',
        detail: 'Custom business applications, portals, and WordPress/Next.js sites',
      },
      {
        icon: Bot,
        label: 'AI Voice & Automation',
        detail: 'AI receptionists, appointment booking, and CRM workflow automation',
      },
      {
        icon: Server,
        label: 'Cloud & Security Controls',
        detail: 'Reliable hosting, CI/CD pipelines, and access governance',
      },
    ],
  },
  {
    id: 'sales-business-dev',
    category: 'Core Strength 03',
    title: 'Sales & Business Development',
    description:
      'Strong capabilities in B2B lead generation, outbound calling, appointment setting, customer support, and structured relationship management to help clients win business.',
    highlight: 'Combining digital marketing with dedicated call center and sales development teams.',
    ctaText: 'Explore Sales Solutions',
    ctaHref: '/services/business-development',
    panelTitle: 'Growth & Outbound Operations',
    rows: [
      {
        icon: Sparkles,
        label: 'B2B Lead Generation',
        detail: 'ICP research, cold calling, email, and LinkedIn prospecting',
      },
      {
        icon: Workflow,
        label: 'Call Center Operations',
        detail: 'Inbound customer support, scheduling, and retention campaigns',
      },
      {
        icon: Database,
        label: 'Digital Marketing & SEO',
        detail: 'Local SEO, Google Business Profile, Google Ads, and CRO',
      },
    ],
  },
  {
    id: 'global-operations',
    category: 'Core Strength 04',
    title: 'Global Operations',
    description:
      'A US business presence in Frisco, Texas supported by dedicated technical, operational, and call center resources in Pakistan for flexible, cost-effective execution.',
    highlight: 'Also connecting Pakistani manufacturers and exporters with US and international B2B buyers.',
    ctaText: 'See Operating Model',
    ctaHref: '/about#leadership',
    panelTitle: 'US Presence · Pakistan Operations',
    rows: [
      {
        icon: Layers,
        label: 'Dedicated Remote Teams',
        detail: 'Scalable engineering, sales, and customer support pods',
      },
      {
        icon: Globe2,
        label: 'International Trade Support',
        detail: 'Structured buyer outreach for Pakistani manufacturers and exporters',
      },
      {
        icon: ShieldCheck,
        label: 'Flexible Engagement Models',
        detail: 'Projects, monthly retainers, dedicated teams, and campaigns',
      },
    ],
  },
  {
    id: 'business-focused',
    category: 'Core Strength 05',
    title: 'Business-Focused Approach',
    description:
      'We focus on understanding real business objectives first—delivering practical technology, automation, and operational support that address actual growth requirements.',
    highlight: 'Built for long-term commercial partnerships rather than one-off handoffs.',
    ctaText: 'Discuss Your Project',
    ctaHref: '/contact',
    panelTitle: 'Practical Commercial Execution',
    rows: [
      {
        icon: Zap,
        label: 'Business-First Scoping',
        detail: 'Solutions matched to operational needs and budgets',
      },
      {
        icon: GitBranch,
        label: '5-Step Working Approach',
        detail: 'Understand, Strategize, Plan, Execute, Support & Improve',
      },
      {
        icon: Lock,
        label: 'Transparent Collaboration',
        detail: 'Honest timelines, clear reporting, and direct ownership',
      },
    ],
  },
]

function StackingPhilosophyCard({
  slide,
  index,
  total,
  progress,
}: {
  slide: SlideItem
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const targetScale = 1 - (total - 1 - index) * 0.024
  const start = index / Math.max(1, total)
  const scale = useTransform(progress, [start, 1], [1, targetScale])

  const cardStyle: MotionStyle = {
    ['--card-top-mobile' as string]: `${74 + index * 10}px`,
    ['--card-top-desktop' as string]: `${84 + index * 14}px`,
    ['--card-z' as string]: 10 + index,
    scale,
    transformOrigin: 'top center',
  }

  return (
    <motion.div
      style={cardStyle}
      className="p41-paddle-card p41-paddle-card-sticky rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-[#FFFFFF] border border-[#E2E8F0] p-5 sm:p-9 lg:p-12 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.08),0_1px_3px_rgba(15,23,42,0.04)] will-change-transform"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-12 items-center">
        {/* ── Left Column: Editorial Information ─────────── */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#2563EB] uppercase mb-1.5 sm:mb-2.5">
            {slide.category}
          </div>

          <h3 className="text-[21px] sm:text-3xl lg:text-[32px] font-extrabold text-[#0F172A] tracking-tight leading-[1.16] sm:leading-[1.18] mb-2 sm:mb-3.5">
            {slide.title}
          </h3>

          <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed mb-3 sm:mb-5">
            {slide.description}
          </p>

          <p className="text-xs sm:text-sm font-medium text-slate-700 border-l-2 border-[#2563EB] pl-3 sm:pl-3.5 mb-4 sm:mb-6 leading-snug sm:leading-normal">
            {slide.highlight}
          </p>

          <div>
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#0F172A] text-white hover:bg-[#2563EB] shadow-sm transition-all group"
            >
              {slide.ctaText}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* ── Right Column: Minimal Dark Architecture Panel ── */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#0F172A] p-4 sm:p-7 text-white border border-slate-800 shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-blue-500/10 blur-3xl"
            />
            <div className="relative z-10">
              <div className="text-xs sm:text-sm font-semibold text-white tracking-tight pb-2.5 mb-2.5 sm:pb-4 sm:mb-4 border-b border-slate-800">
                {slide.panelTitle}
              </div>

              <div className="space-y-2 sm:space-y-3">
                {slide.rows.map((row) => {
                  const Icon = row.icon
                  return (
                    <div
                      key={row.label}
                      className="flex items-start gap-2.5 sm:gap-3.5 rounded-lg sm:rounded-xl bg-slate-900/75 p-2.5 sm:p-3.5 border border-slate-800/80"
                    >
                      <div className="flex size-7 sm:size-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                        <Icon size={15} />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                          {row.label}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug sm:leading-relaxed">
                          {row.detail}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function PaddleStackingSection() {
  const deckRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section
      aria-label="Core Philosophy and Capabilities"
      className="relative py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] overflow-visible border-b border-slate-200/80"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={deckRef}
          className="relative flex flex-col gap-8 sm:gap-10 lg:gap-14 pb-6 sm:pb-12"
        >
          {slides.map((slide, index) => (
            <StackingPhilosophyCard
              key={slide.id}
              slide={slide}
              index={index}
              total={slides.length}
              progress={smoothProgress}
            />
          ))}
        </div>
      </div>

      <style>{`
        .p41-paddle-card-sticky {
          position: sticky;
          top: var(--card-top-mobile);
          z-index: var(--card-z);
        }
        @media (min-width: 1024px) {
          .p41-paddle-card-sticky {
            top: var(--card-top-desktop);
          }
        }
      `}</style>
    </section>
  )
}
