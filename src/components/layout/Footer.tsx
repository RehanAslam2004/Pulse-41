'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { C } from '@/lib/design/tokens'
import { PulseLogo } from '@/components/brand/PulseLogo'
import { company, type PaymentCardNetwork } from '@/content/company'

function PaymentNetworkBadge({ network }: { network: PaymentCardNetwork }) {
  switch (network) {
    case 'visa':
      return (
        <span
          aria-label="Visa"
          className="inline-flex h-7 items-center justify-center rounded border border-slate-700 bg-white px-2.5 text-[11px] font-extrabold italic tracking-tight text-[#1A1F71]"
        >
          VISA
        </span>
      )
    case 'mastercard':
      return (
        <span
          aria-label="Mastercard"
          className="inline-flex h-7 items-center justify-center gap-1 rounded border border-slate-700 bg-white px-2"
        >
          <svg width="24" height="15" viewBox="0 0 24 15" aria-hidden="true">
            <circle cx="9" cy="7.5" r="6" fill="#EB001B" />
            <circle cx="15" cy="7.5" r="6" fill="#F79E1B" fillOpacity="0.88" />
          </svg>
        </span>
      )
    case 'amex':
      return (
        <span
          aria-label="American Express"
          className="inline-flex h-7 items-center justify-center rounded border border-slate-700 bg-[#2E77BC] px-2 text-[10px] font-extrabold tracking-tight text-white"
        >
          AMEX
        </span>
      )
    case 'discover':
      return (
        <span
          aria-label="Discover"
          className="inline-flex h-7 items-center justify-center rounded border border-slate-700 bg-white px-2 text-[10px] font-extrabold tracking-tight text-[#231F20]"
        >
          DISCOVER
        </span>
      )
  }
}

export function Footer() {
  const pathname = usePathname()

  // Do not render marketing footer on administrative portals
  if (pathname?.startsWith('/admin')) {
    return null
  }

  const cols = [
    {
      heading: 'COMPANY',
      items: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      heading: 'SERVICES',
      items: [
        { label: 'Software Engineering', href: '/services/software-engineering' },
        { label: 'AI & Automation', href: '/ai-solutions' },
        { label: 'Cloud & Cybersecurity', href: '/services/cloud-devops' },
        { label: 'Digital Growth', href: '/services/digital-marketing' },
      ],
    },
    {
      heading: 'RESOURCES',
      items: [
        { label: 'Insights', href: '/insights' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Solutions', href: '/solutions' },
        { label: 'Pricing & Models', href: '/pricing' },
      ],
    },
    {
      heading: 'LEGAL',
      items: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'Refund & Cancellation Policy', href: '/refund-policy' },
        { label: 'Acceptable Use Policy', href: '/acceptable-use' },
        { label: 'Accessibility Statement', href: '/accessibility' },
        { label: 'Data Processing (DPA)', href: '/dpa' },
      ],
    },
  ]

  const enabledNetworks = company.paymentMethods.enabledCardNetworks

  return (
    <footer
      className="px-4 sm:px-8 pt-14 sm:pt-18 pb-0"
      style={{ background: C.navy, borderTop: '1px solid rgba(203,213,225,0.06)' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.7fr 0.9fr 1.15fr 1fr 1.25fr',
            gap: 36,
            marginBottom: 48,
          }}
          className="p41-footer-grid"
        >
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                marginBottom: 18,
                display: 'inline-block',
                textDecoration: 'none',
              }}
            >
              <PulseLogo height={20} dark={true} />
            </Link>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.7, maxWidth: 290, margin: '0 0 18px' }}>
              International software engineering, applied AI, cloud, and digital technology partner for organizations across the US, UK, and Europe.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
              <a
                href={`mailto:${company.email}`}
                style={{ fontSize: 13, color: '#93C5FD', textDecoration: 'none', fontWeight: 600 }}
                className="hover:underline"
              >
                {company.email}
              </a>
              <span style={{ fontSize: 12, color: '#8DADC8' }}>
                Serving US, EU, UK &amp; International Markets
              </span>
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#64748B',
                textTransform: 'uppercase',
              }}
            >
              {company.tagline}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.heading}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: C.lightBlue,
                  textTransform: 'uppercase',
                  marginBottom: 18,
                }}
              >
                {col.heading}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {col.items.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    style={{
                      textDecoration: 'none',
                      fontSize: 13.5,
                      color: '#8DADC8',
                      fontFamily: 'var(--font-inter, Inter, sans-serif)',
                      transition: 'color 0.2s',
                      padding: 0,
                    }}
                    className="hover:text-blue-300"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Billing & Payment Acceptance Trust Strip */}
        <div
          style={{
            borderTop: '1px solid rgba(203,213,225,0.08)',
            padding: '18px 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 14px' }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#93C5FD',
              }}
            >
              Billing &amp; Payment Methods
            </span>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>
              {company.paymentMethods.billingSummary}
            </span>
          </div>

          {enabledNetworks.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600 }}>We Accept:</span>
              {enabledNetworks.map((net) => (
                <PaymentNetworkBadge key={net} network={net} />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Copyright & Quick Links */}
        <div
          style={{
            borderTop: '1px solid rgba(203,213,225,0.07)',
            padding: '22px 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span style={{ fontSize: 13, color: '#64748B' }}>
            © 2026 {company.legalName}. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '14px 22px', flexWrap: 'wrap' }}>
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Cookies', href: '/cookies' },
              { label: 'Refunds', href: '/refund-policy' },
              { label: 'Accessibility', href: '/accessibility' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{ fontSize: 13, color: '#64748B', textDecoration: 'none', transition: 'color 0.2s' }}
                className="hover:text-blue-300"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              style={{ fontSize: 13, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              className="hover:text-blue-400"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .p41-footer-grid { grid-template-columns: 1.7fr 0.9fr 1.15fr 1fr 1.25fr !important; }
        @media (max-width: 1024px) { .p41-footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 540px) { .p41-footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
