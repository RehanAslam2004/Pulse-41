'use client'

import Link from 'next/link'
import { ArrowRight, MapPin, Globe2 } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { company } from '@/content/company'

export function OperatingModelSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="section-label">OPERATING MODEL &amp; LEADERSHIP</div>
            <h2 className="text-[clamp(28px,3vw,42px)] font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.1] m-0">
              US Presence. Pakistan Operations.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {company.coreMessage}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* US Presence */}
          <Reveal className="lg:col-span-4">
            <div className="h-full p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600 mb-2">
                  US Presence
                </div>
                <h3 className="text-xl font-extrabold text-[#0F172A] mb-3">
                  Frisco, Texas
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Direct US market alignment, client relationships, business development, and commercial accountability for American organizations.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                {company.offices.us.singleLine}
              </div>
            </div>
          </Reveal>

          {/* Pakistan Operations */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="h-full p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600 mb-2">
                  Operational Base
                </div>
                <h3 className="text-xl font-extrabold text-[#0F172A] mb-3">
                  Pakistan Delivery Teams
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Skilled software engineers, AI specialists, digital marketers, call center representatives, and sales operations supporting flexible delivery.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                Operations: Pakistan · US-aligned business hours
              </div>
            </div>
          </Reveal>

          {/* Founder Teaser */}
          <Reveal delay={0.14} className="lg:col-span-4">
            <div className="h-full p-7 rounded-2xl bg-[#0F172A] text-white border border-slate-800 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-400/40 flex items-center justify-center text-sm font-extrabold text-blue-300 tracking-wider">
                    {company.founder.initials}
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-white leading-tight">
                      {company.founder.name}
                    </div>
                    <div className="text-xs font-semibold text-blue-300">
                      {company.founder.role} · Pulse41
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {company.founder.bio[0]}
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {company.founder.disclaimer}
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-slate-800">
                <Link
                  href="/about#leadership"
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Read Founder Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
