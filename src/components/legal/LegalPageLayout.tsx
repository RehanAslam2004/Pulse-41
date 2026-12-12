import type { ReactNode } from 'react'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { Mail, ArrowRight } from 'lucide-react'
import { C } from '@/lib/design/tokens'
import { Reveal } from '@/components/motion/Reveal'
import { company } from '@/content/company'

export interface LegalSection {
  icon: LucideIcon
  title: string
  content: ReactNode
}

export const LEGAL_NAV_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Acceptable Use', href: '/acceptable-use' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Data Processing (DPA)', href: '/dpa' },
] as const

interface LegalPageLayoutProps {
  currentPath: string
  eyebrow: string
  title: string
  subtitle: string
  lastUpdated?: string
  sections: LegalSection[]
  contactHeading?: string
  contactBody?: string
}

export function LegalPageLayout({
  currentPath,
  eyebrow,
  title,
  subtitle,
  lastUpdated = company.legalConfig.lastUpdated,
  sections,
  contactHeading = 'Questions & Legal Inquiries',
  contactBody = 'For questions regarding this policy, data requests, or commercial documentation prior to signing a Statement of Work, contact our team directly:',
}: LegalPageLayoutProps) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 sm:pt-28 pb-24">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-xs sm:text-sm text-slate-500 flex items-center gap-2 flex-wrap"
        >
          <Link href="/" className="text-[#2563EB] hover:underline no-underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-400">Legal</span>
          <span>/</span>
          <span className="text-[#0F172A] font-semibold">{title}</span>
        </nav>

        {/* Hero */}
        <Reveal type="up">
          <div className="mb-8">
            <div className="section-label mb-3">{eyebrow}</div>
            <h1 className="text-[clamp(32px,4.5vw,50px)] font-extrabold text-[#0F172A] tracking-[-0.03em] leading-[1.1] mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-3 max-w-3xl">
              {subtitle}
            </p>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">
              Last Updated: {lastUpdated} · Published by {company.legalConfig.entityDisplayName}
            </div>
          </div>
        </Reveal>

        {/* Legal Suite Cross-Navigation */}
        <nav
          aria-label="Legal and Policy Pages"
          className="mb-10 flex flex-wrap gap-2 pb-6 border-b border-slate-200/80"
        >
          {LEGAL_NAV_LINKS.map((item) => {
            const active = item.href === currentPath
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors no-underline ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Policy Sections */}
        <div className="flex flex-col gap-6 sm:gap-7">
          {sections.map((section, idx) => {
            const Icon = section.icon
            return (
              <Reveal key={section.title} type="up" delay={Math.min(idx * 0.04, 0.2)}>
                <section className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-9 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div
                      className="size-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0"
                      style={{ color: C.blue }}
                    >
                      <Icon size={19} />
                    </div>
                    <h2 className="text-lg sm:text-[21px] font-bold text-[#0F172A] tracking-[-0.02em] m-0">
                      {section.title}
                    </h2>
                  </div>
                  <div className="text-sm sm:text-[15px] text-slate-600 leading-[1.75] space-y-3">
                    {section.content}
                  </div>
                </section>
              </Reveal>
            )
          })}
        </div>

        {/* Contact & Review Notice */}
        <Reveal type="up" delay={0.15}>
          <div className="mt-10 bg-[#0F172A] rounded-2xl p-6 sm:p-9 text-white flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Mail size={20} color={C.lightBlue} />
              <h3 className="text-lg sm:text-xl font-bold m-0 text-white">{contactHeading}</h3>
            </div>
            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed m-0">
              {contactBody}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <div>
                <span className="text-[11px] text-slate-400 block uppercase tracking-wider font-bold mb-0.5">
                  Email
                </span>
                <a
                  href={`mailto:${company.legalConfig.contactEmail}`}
                  className="text-sm sm:text-[15px] font-semibold text-[#93C5FD] hover:underline no-underline"
                >
                  {company.legalConfig.contactEmail}
                </a>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block uppercase tracking-wider font-bold mb-0.5">
                  Mailing Address
                </span>
                <span className="text-sm sm:text-[15px] font-medium text-slate-200">
                  {company.legalConfig.mailingAddress}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block uppercase tracking-wider font-bold mb-0.5">
                  Contact Form
                </span>
                <Link
                  href={company.legalConfig.contactPath}
                  className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-white hover:text-[#93C5FD] no-underline"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-3 mt-1 border-t border-slate-800 m-0">
              Note: Commercial engagements, service levels, governing law, and data processing obligations are formally established in mutually signed client agreements and Statements of Work.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
