'use client'

import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { services, type ServicePractice } from '@/content/services'
import { ServicesStack } from '@/components/ui/services-stack'

const matrix = [
  { challenge: 'Outdated websites, portals, or manual internal tools', capability: 'Technology & Software Development', tech: 'Next.js, React, WordPress, Mobile, APIs', result: 'Modern, maintainable digital products' },
  { challenge: 'Missed inbound calls & repetitive customer inquiries', capability: 'AI & Business Automation', tech: 'AI Voice Agents, Chatbots, CRM Automation', result: 'Faster response & lower manual work' },
  { challenge: 'Low search visibility & inconsistent inbound leads', capability: 'Digital Marketing & Online Growth', tech: 'SEO, Local SEO, Google Ads, CRO', result: 'Measurable online visibility & leads' },
  { challenge: 'Need for scalable support or calling capacity', capability: 'Call Center & Outsourced Operations', tech: 'Inbound/Outbound, SDRs, Remote Teams', result: 'Dedicated customer & sales coverage' },
  { challenge: 'Inconsistent B2B sales pipeline & prospecting', capability: 'Business Development & Sales Solutions', tech: 'ICP Research, Multi-Channel Outreach, CRM', result: 'Repeatable B2B appointment pipeline' },
  { challenge: 'Reaching US & overseas B2B buyers for exports', capability: 'International Trade & Export Development', tech: 'Buyer Research, B2B Outreach, Trade Support', result: 'Structured manufacturer-buyer introductions' },
  { challenge: 'Unclear software roadmap or disconnected workflows', capability: 'Technology Consulting & Transformation', tech: 'Audits, Digitization, CRM Adoption', result: 'Clear roadmap & streamlined operations' },
  { challenge: 'Cloud reliability, release friction & security gaps', capability: 'Cloud & Cybersecurity', tech: 'AWS, Azure, CI/CD, Vulnerability Scans', result: 'Resilient hosting & stronger access controls' },
  { challenge: 'Disconnected spreadsheets & slow executive reporting', capability: 'Data & Analytics', tech: 'Data Pipelines, KPI Dashboards, BI', result: 'Trusted, automated operational reporting' },
]

export function ServicesPageClient({ servicesData }: { servicesData?: ServicePractice[] } = {}) {
  const currentServices = servicesData && servicesData.length > 0 ? servicesData : services

  // 5 additional divisions complementing the 4 flagship stacking cards
  const extendedSlugs = [
    'call-center',
    'business-development',
    'international-trade',
    'technology-consulting',
    'data-analytics',
  ]
  const extendedServices = currentServices.filter((s) => extendedSlugs.includes(s.slug))
  const displayExtended = extendedServices.length > 0 ? extendedServices : currentServices.slice(4)

  return (
    <div className="page-enter bg-[#0F172A] text-white">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-8 border-b border-[#CBD5E1]/10"
        style={{
          background: 'linear-gradient(135deg, #1E293B 0%, #16253f 60%, #0F172A 100%)',
        }}
      >
        {/* Subtle Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#3B82F6]/10 blur-[130px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#93C5FD]/08 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="hero-animate hero-d1 text-xs font-semibold tracking-[0.16em] uppercase text-blue-400 mb-4">
                Services &amp; Capabilities Portfolio
              </div>
              <h1
                className="hero-animate hero-d2 text-[clamp(2.75rem,5.5vw,5rem)] font-extrabold leading-[1.02] text-white tracking-[-0.035em] mb-6"
              >
                TECHNOLOGY. AI.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#CBD5E1] to-[#93C5FD]">
                  BUSINESS GROWTH.
                </span>
              </h1>
              <p className="hero-animate hero-d3 text-lg sm:text-xl leading-relaxed text-[#CBD5E1] max-w-xl mb-8">
                Nine integrated divisions spanning software development, AI automation, digital marketing, call center operations, business development, international trade, consulting, cloud, and analytics.
              </p>

              {/* Trust Badges */}
              <div className="hero-animate hero-d4 flex flex-wrap items-center gap-6 pt-6 border-t border-[#CBD5E1]/15 text-sm text-[#93C5FD]">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                  <span className="text-[#CBD5E1]">{currentServices.length} Business Divisions</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                  <span className="text-[#CBD5E1]">US Presence · Pakistan Operations</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                  <span className="text-[#CBD5E1]">Flexible Engagement Models</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Practice Directory */}
            <div className="hero-animate hero-d4 lg:col-span-6 xl:col-span-5">
              <div className="rounded-2xl p-6 sm:p-7 bg-[#1E293B]/80 border border-[#CBD5E1]/20 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#CBD5E1]/10">
                  <div className="text-xs font-bold tracking-[0.16em] text-[#93C5FD] uppercase">
                    Business Divisions
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {currentServices.map((s, i) => (
                    <Link
                      key={s.slug || i}
                      href={`/services/${s.slug}`}
                      className="group flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-[#3B82F6]/15 border border-[#CBD5E1]/10 hover:border-[#3B82F6]/40 transition-all duration-200 text-decoration-none"
                    >
                      <span className="text-sm font-semibold text-[#CBD5E1] group-hover:text-white transition-colors">
                        {s.title}
                      </span>
                      <span className="text-xs text-[#93C5FD] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 21ST.DEV FLAGSHIP STACKING CARDS ──────────────────────────────── */}
      <section id="flagship-stack" className="relative">
        <ServicesStack eyebrow="Pulse41 Practice Stack" />
      </section>

      {/* ── EXTENDED PRACTICES (FULL-SPECTRUM TECHNOLOGY DELIVERY) ───────── */}
      <section id="extended-practices" className="relative bg-[#F8FAFC] py-24 sm:py-32 border-y border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <Reveal className="mb-14">
            <div className="text-xs font-bold tracking-[0.16em] text-[#2563EB] uppercase mb-3">
              Additional Divisions
            </div>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold text-[#1E293B] tracking-[-0.025em] mb-4 leading-tight">
              Operations, Sales, Trade &amp; Advisory
            </h2>
            <p className="text-base sm:text-lg text-[#64748B] max-w-2xl leading-relaxed">
              Complementing our software, AI, marketing, and cloud capabilities with dedicated call center operations, B2B business development, international export outreach, consulting, and analytics.
            </p>
          </Reveal>

          <Reveal type="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {displayExtended.map((s, i) => (
              <div
                key={s.slug || i}
                className="group relative flex flex-col justify-between bg-white rounded-2xl p-7 sm:p-9 border border-[#CBD5E1] shadow-sm hover:shadow-xl hover:border-[#3B82F6]/50 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-end mb-4 pb-3 border-b border-[#CBD5E1]/60">
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B82F6] group-hover:text-[#2563EB] transition-colors"
                    >
                      <span>Practice Blueprint</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B] mb-3 leading-snug group-hover:text-[#3B82F6] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">
                    {s.description}
                  </p>

                  <div className="text-[11px] font-mono font-bold text-[#1E293B]/70 uppercase tracking-wider mb-3">
                    Key Capabilities
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {s.capabilities.slice(0, 6).map((cap, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-2 text-xs font-medium text-[#1E293B] bg-[#F8FAFC] border border-[#CBD5E1]/70 px-3 py-2 rounded-lg"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                        <span className="truncate">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#CBD5E1]/50 flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-medium text-[#1E293B]">Flexible Delivery</span>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-semibold text-[#3B82F6] hover:underline"
                  >
                    Explore Division Details →
                  </Link>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── SERVICE MATRIX ─────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 bg-[#1E293B] border-b border-[#CBD5E1]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <Reveal className="mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#93C5FD] text-xs font-mono font-bold uppercase tracking-wider mb-4">
              DIAGNOSTIC MATRIX
            </div>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold text-white tracking-[-0.025em] mb-4 leading-tight">
              Match your challenge to our practice capability.
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
              Every engagement starts with clear technical objectives and measurable operational outcomes.
            </p>
          </Reveal>

          <Reveal type="stagger">
            <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1]/15 bg-[#0F172A]/70 shadow-2xl backdrop-blur-sm">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-white/[0.04] border-b border-[#CBD5E1]/15">
                    <th className="py-4 px-6 text-[11px] font-mono font-bold text-[#93C5FD] tracking-wider uppercase">
                      Business Challenge
                    </th>
                    <th className="py-4 px-6 text-[11px] font-mono font-bold text-[#93C5FD] tracking-wider uppercase">
                      Practice Capability
                    </th>
                    <th className="py-4 px-6 text-[11px] font-mono font-bold text-[#93C5FD] tracking-wider uppercase">
                      Technology Stack
                    </th>
                    <th className="py-4 px-6 text-[11px] font-mono font-bold text-[#93C5FD] tracking-wider uppercase">
                      Delivered Outcome
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBD5E1]/10">
                  {matrix.map((row, i) => (
                    <tr
                      key={i}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-5 px-6 text-sm text-[#CBD5E1]">
                        {row.challenge}
                      </td>
                      <td className="py-5 px-6 text-sm font-semibold text-white">
                        {row.capability}
                      </td>
                      <td className="py-5 px-6 text-sm font-mono text-[#93C5FD]">
                        {row.tech}
                      </td>
                      <td className="py-5 px-6 text-sm font-semibold text-[#3B82F6]">
                        <span className="inline-flex items-center gap-1.5 bg-[#3B82F6]/10 px-2.5 py-1 rounded-md border border-[#3B82F6]/20">
                          <span>↑</span>
                          <span>{row.result}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── VAULT CTA ────────────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-3xl p-8 sm:p-14 border border-[#CBD5E1]/30 shadow-2xl text-center"
              style={{
                background: 'linear-gradient(135deg, #1E293B 0%, #16253f 60%, #0F172A 100%)',
              }}
            >
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#3B82F6]/15 blur-[120px] rounded-full pointer-events-none" />

              <div className="relative z-10">
                <div className="text-xs font-bold tracking-[0.18em] text-[#93C5FD] uppercase mb-4">
                  Get Started
                </div>

                <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold text-white tracking-[-0.03em] mb-6 leading-tight max-w-2xl mx-auto">
                  Ready to build your next software product?
                </h2>

                <p className="text-base sm:text-lg text-[#CBD5E1] max-w-xl mx-auto mb-10 leading-relaxed">
                  Tell us about your business goals and technical requirements. Our engineering team will review your scope and outline a clear delivery plan.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-[#3B82F6] hover:bg-[#2563EB] transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-sm tracking-wide"
                  >
                    <span>Discuss Your Project</span>
                    <span className="text-base">→</span>
                  </Link>
                  <Link
                    href="/solutions"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/15 border border-[#CBD5E1]/30 transition-all duration-200 text-sm"
                  >
                    Explore Solutions
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
