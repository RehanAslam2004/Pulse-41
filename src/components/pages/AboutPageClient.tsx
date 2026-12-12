'use client'

import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { company } from '@/content/company'
import { CheckCircle2, ArrowRight, MapPin, Globe2 } from 'lucide-react'

export function AboutPageClient() {
  return (
    <div className="page-enter bg-white text-[#0F172A] selection:bg-[#3B82F6]/20">
      {/* ── 1. HERO SECTION ────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 min-h-[72vh] flex items-center bg-[#F8FAFC] border-b border-[#E2E8F0] overflow-hidden">
        <div
          className="hidden md:block absolute right-0 top-0 w-[46%] lg:w-[48%] h-full pointer-events-none"
          style={{
            clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80"
            alt="Abstract circuit and computing hardware representing Pulse41 technology solutions"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full relative z-10">
          <div className="max-w-xl lg:max-w-2xl">
            <div className="hero-animate hero-d1 text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-4">
              ABOUT PULSE41
            </div>

            <h1 className="hero-animate hero-d2 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.03] text-[#0F172A] tracking-[-0.035em] mb-6">
              TECHNOLOGY. AI.
              <br />
              <span className="text-[#2563EB]">BUSINESS GROWTH.</span>
            </h1>

            <p className="hero-animate hero-d3 text-lg sm:text-xl leading-relaxed text-[#475569] mb-8 max-w-xl">
              {company.coreMessage}
            </p>

            <div className="hero-animate hero-d4 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-md shadow-[#2563EB]/25 hover:shadow-lg transition-all"
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] font-semibold text-sm transition-all"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT PULSE41 & OPERATING MODEL ─────────────────────────── */}
      <section className="py-24 sm:py-28 px-4 sm:px-8 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <Reveal type="left">
                <div className="text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">
                  WHO WE ARE
                </div>

                <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold text-[#0F172A] tracking-[-0.025em] mb-6 leading-tight">
                  A US-focused technology and business solutions partner.
                </h2>

                {company.aboutParagraphs.map((para, idx) => (
                  <p key={idx} className="text-base sm:text-lg text-[#475569] leading-relaxed mb-5">
                    {para}
                  </p>
                ))}

                <div className="border-l-4 border-[#2563EB] pl-5 py-2 my-6 bg-[#EFF6FF]/60 rounded-r-xl">
                  <p className="text-sm sm:text-base font-semibold text-[#0F172A] leading-relaxed">
                    &ldquo;{company.differentiator}&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal type="right">
                <div className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#CBD5E1] shadow-sm">
                  <div className="text-xs font-bold tracking-widest text-[#2563EB] uppercase pb-4 mb-4 border-b border-[#E2E8F0]">
                    COMPANY SNAPSHOT
                  </div>

                  <div className="flex flex-col divide-y divide-[#E2E8F0]">
                    {[
                      ['Brand Tagline', company.tagline],
                      ['US Office', company.offices.us.singleLine],
                      ['Operational Base', company.offices.operations.singleLine],
                      ['Primary Market', 'United States & International Markets'],
                      ['Business Divisions', '9 Integrated Service Divisions'],
                      ['Engagement Models', company.deliveryModels.join(', ')],
                    ].map(([k, v]) => (
                      <div key={k} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="text-[11px] font-mono font-bold text-[#64748B] uppercase tracking-wider mb-1">
                          {k}
                        </div>
                        <div className="text-sm font-semibold text-[#0F172A] leading-snug">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. VISION & MISSION ────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#0F172A] text-white relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3B82F6]/08 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="p-8 sm:p-10 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
                <div className="text-xs font-bold tracking-[0.2em] text-[#93C5FD] uppercase mb-3">
                  OUR VISION
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-tight tracking-[-0.02em]">
                  Trusted International Technology &amp; Growth Partner
                </h3>
                <p className="text-base text-slate-300 leading-relaxed font-normal">
                  {company.vision}
                </p>
              </div>

              <div className="p-8 sm:p-10 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
                <div className="text-xs font-bold tracking-[0.2em] text-[#93C5FD] uppercase mb-3">
                  OUR MISSION
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-tight tracking-[-0.02em]">
                  Reliable Technology, AI &amp; Operational Support
                </h3>
                <p className="text-base text-slate-300 leading-relaxed font-normal">
                  {company.mission}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 4. LEADERSHIP (FOUNDER PROFILE) ────────────────────────────── */}
      <section id="leadership" className="scroll-mt-24 py-24 sm:py-28 px-4 sm:px-8 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">
              OUR LEADERSHIP
            </div>
            <h2 className="text-[clamp(2rem,3.2vw,2.75rem)] font-extrabold text-[#0F172A] tracking-[-0.025em] mb-10 leading-tight">
              Founder &amp; Leadership
            </h2>

            <div className="rounded-3xl bg-[#F8FAFC] border border-[#CBD5E1] p-7 sm:p-10 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8">
                {/* Neutral Monogram Avatar until official photo is supplied */}
                <div
                  aria-label={`${company.founder.name} monogram`}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#0F172A] text-white border border-slate-700 flex items-center justify-center text-2xl sm:text-3xl font-extrabold tracking-wider shrink-0 shadow-md"
                >
                  {company.founder.initials}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                      {company.founder.name}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-[#2563EB]">
                      {company.founder.role}
                    </span>
                  </div>

                  <div className="space-y-4 mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {company.founder.bio.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    {company.founder.disclaimer}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 5. OUR CORE STRENGTHS (5-COLUMN GRID) ──────────────────────── */}
      <section className="py-24 sm:py-28 px-4 sm:px-8 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-14">
            <div className="text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">
              OUR CORE STRENGTHS
            </div>
            <h2 className="text-[clamp(2rem,3.2vw,2.75rem)] font-extrabold text-[#0F172A] tracking-[-0.025em] mb-2 leading-tight">
              What Powers Every Pulse41 Engagement
            </h2>
            <p className="text-base text-[#64748B]">
              Five foundational capabilities connecting US market familiarity with global technical and operational delivery.
            </p>
          </Reveal>

          <Reveal type="stagger" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
            {company.coreStrengths.map((strength, i) => (
              <div
                key={strength.title}
                className="group flex flex-col justify-between bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:border-[#3B82F6]/40 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="text-xs font-bold text-[#2563EB] tracking-[0.14em] uppercase mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-bold text-sm text-[#0F172A] mb-2.5 leading-snug">
                    {strength.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {strength.desc}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── 6. WHY CHOOSE PULSE41 & TARGET MARKETS ─────────────────────── */}
      <section className="py-24 sm:py-28 px-4 sm:px-8 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Why Choose Pulse41 */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">
                  WHY CHOOSE PULSE41
                </div>
                <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-extrabold text-[#0F172A] tracking-[-0.025em] mb-6 leading-tight">
                  Built for Long-Term Business Partnerships
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {company.whyChoose.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[#0F172A] leading-snug">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Target Markets */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal delay={0.1}>
                <div className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-3">
                    <MapPin className="w-4 h-4" />
                    {company.targetMarkets.primary.title}
                  </div>
                  <ul className="space-y-2 text-sm text-[#475569]">
                    {company.targetMarkets.primary.segments.map((seg) => (
                      <li key={seg} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                        <span>{seg}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] mt-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-3">
                    <Globe2 className="w-4 h-4" />
                    {company.targetMarkets.additional.title}
                  </div>
                  <ul className="space-y-2 text-sm text-[#475569]">
                    {company.targetMarkets.additional.segments.map((seg) => (
                      <li key={seg} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                        <span>{seg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. US & INTERNATIONAL DELIVERY STANDARDS ───────────────────── */}
      <section className="py-24 sm:py-28 px-4 sm:px-8 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-bold tracking-[0.2em] text-[#2563EB] uppercase mb-3">
              OPERATIONAL STANDARDS
            </div>
            <h2 className="text-[clamp(2rem,3.2vw,2.75rem)] font-extrabold text-[#0F172A] tracking-[-0.025em] mb-4 leading-tight">
              US &amp; International Delivery Standards
            </h2>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Structured to meet the communication, security, and commercial accountability standards expected by US and international organizations.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {company.marketDeliveryStandards.map((std, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all flex items-start gap-4 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] mb-1.5 leading-snug">
                    {std.requirement}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {std.response}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. LEGAL & GOVERNANCE BOUNDARIES ───────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-xs font-bold tracking-[0.2em] text-[#93C5FD] uppercase mb-8 text-center">
              COMMERCIAL &amp; DELIVERY BOUNDARIES
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {company.legalBoundaries.map((b, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-slate-900/60 border border-slate-800"
                >
                  <div className="text-xs font-semibold text-[#93C5FD] mb-1.5">
                    PROVISION 0{i + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 9. BOTTOM CONVERSION CTA ───────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white tracking-[-0.025em] mb-4 leading-tight">
              BUILD &amp; GROW WITH PULSE41.
            </h2>
            <p className="text-base sm:text-lg text-blue-100 max-w-xl mx-auto mb-8 leading-relaxed">
              Whether you need custom software, AI automation, digital marketing, or dedicated sales and support operations, we are ready to talk.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[#2563EB] hover:bg-slate-50 font-extrabold text-sm shadow-xl transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
