import type { Metadata } from 'next'
import Link from 'next/link'
import { Cookie, Settings, ShieldCheck, BarChart3, Sliders } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Pulse41 Cookie Policy explaining how essential cookies, security tokens, and optional analytics technologies work on pulse41.com.',
  openGraph: {
    title: 'Cookie Policy | Pulse41',
    description:
      'Learn how pulse41.com uses essential cookies and how you can manage your browser cookie preferences.',
  },
}

export default function CookiesPage() {
  const sections: LegalSection[] = [
    {
      icon: Cookie,
      title: '1. What Are Cookies?',
      content: (
        <p className="m-0">
          Cookies are small text files stored by your web browser when you visit a website. They help websites maintain session state, keep administrative logins secure, remember preferences, and understand site reliability.
        </p>
      ),
    },
    {
      icon: ShieldCheck,
      title: '2. Strictly Necessary Cookies',
      content: (
        <>
          <p className="m-0">
            Pulse41 uses strictly necessary cookies and local browser state only where required for core website functionality and security:
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>
              <strong className="text-slate-900">Authentication &amp; Session Security:</strong> Used strictly for authorized Pulse41 staff signing into the internal administrative portal via Supabase Auth. Public marketing visitors do not require an account or login cookie to browse pulse41.com.
            </li>
            <li>
              <strong className="text-slate-900">Routing &amp; Infrastructure Security:</strong> Short-lived technical cookies or headers handled by our hosting provider (Vercel) to protect against automated abuse and maintain reliable page delivery.
            </li>
          </ul>
        </>
      ),
    },
    {
      icon: BarChart3,
      title: '3. Analytics & Marketing Technologies',
      content: (
        <p className="m-0">
          Pulse41 does not run invasive cross-site advertising trackers on pulse41.com. If optional privacy-respecting analytics or campaign measurement tools are introduced in the future, they will be disclosed here and—where required in the EU, UK, or applicable jurisdictions—activated only after obtaining user consent.
        </p>
      ),
    },
    {
      icon: Settings,
      title: '4. Third-Party Services',
      content: (
        <p className="m-0">
          External links or embedded third-party resources (such as external fonts or third-party links you choose to open) are governed by the respective third party’s privacy and cookie practices. For more information on how we handle data across our infrastructure providers, see our{' '}
          <Link href="/privacy" className="text-[#2563EB] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      ),
    },
    {
      icon: Sliders,
      title: '5. Managing Your Cookie Preferences',
      content: (
        <>
          <p className="m-0">
            You can control, block, or delete cookies at any time through your web browser settings (such as Chrome, Safari, Edge, or Firefox). Disabling strictly necessary cookies will not affect reading public pages on pulse41.com, though it may prevent authenticated administrative sessions from functioning.
          </p>
        </>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/cookies"
      eyebrow="LEGAL & PRIVACY"
      title="Cookie Policy"
      subtitle="This Cookie Policy explains how Pulse41 uses cookies and similar browser technologies on pulse41.com and how you can control them."
      sections={sections}
    />
  )
}
