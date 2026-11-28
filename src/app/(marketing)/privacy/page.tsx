import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye, Lock, Shield, FileText, Globe, Clock, CheckCircle2 } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Pulse41 collects, uses, stores, and protects personal and business information submitted through pulse41.com and our service inquiries.',
  openGraph: {
    title: 'Privacy Policy | Pulse41',
    description:
      'Learn how Pulse41 handles website inquiries, career applications, data retention, third-party hosting providers, and your privacy rights.',
  },
}

export default function PrivacyPage() {
  const sections: LegalSection[] = [
    {
      icon: Eye,
      title: '1. Information We Collect',
      content: (
        <>
          <p className="m-0">
            Pulse41 collects only the information reasonably needed to operate <strong className="text-slate-900">pulse41.com</strong>, respond to business inquiries, evaluate job applications, and deliver contracted services:
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>
              <strong className="text-slate-900">Contact &amp; Project Inquiries:</strong> Name, business email address, company name, project category, estimated budget, timeline, and message submitted through our Contact or Quote forms.
            </li>
            <li>
              <strong className="text-slate-900">Newsletter Subscriptions:</strong> Email address provided when you choose to subscribe to Pulse41 updates.
            </li>
            <li>
              <strong className="text-slate-900">Career Applications:</strong> Contact information, portfolio or LinkedIn links, cover notes, and resume files submitted through our Careers page.
            </li>
            <li>
              <strong className="text-slate-900">Technical &amp; Server Logs:</strong> Basic request metadata (such as IP address, browser type, requested URL, and timestamps) processed automatically by our hosting infrastructure to maintain site availability and security.
            </li>
          </ul>
        </>
      ),
    },
    {
      icon: Lock,
      title: '2. How We Use Information & Legal Bases',
      content: (
        <>
          <p className="m-0">
            We use collected information strictly for legitimate operational purposes, contractual steps at your request, legal obligations, or with your consent where required:
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>Responding to project inquiries, scoping technical proposals, and communicating with prospective or active clients.</li>
            <li>Reviewing job applications and coordinating candidate interviews.</li>
            <li>Maintaining website security, preventing abuse or spam, and troubleshooting technical issues.</li>
            <li>Fulfilling contractual obligations under executed client agreements and Statements of Work.</li>
          </ul>
          <p className="m-0">
            Pulse41 does <strong className="text-slate-900">not</strong> sell personal information or share inquiry data with third-party data brokers.
          </p>
        </>
      ),
    },
    {
      icon: FileText,
      title: '3. Service Providers & Data Sharing',
      content: (
        <>
          <p className="m-0">
            We rely on established cloud infrastructure providers to host our website and store form submissions securely, including:
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>
              <strong className="text-slate-900">Vercel:</strong> Application hosting, edge routing, and operational request logging.
            </li>
            <li>
              <strong className="text-slate-900">Supabase:</strong> Managed PostgreSQL database, file storage for uploaded resumes, and authenticated admin access.
            </li>
          </ul>
          <p className="m-0">
            We may also disclose information where required by applicable law, valid legal process, or to protect the security and rights of Pulse41 and our clients.
          </p>
        </>
      ),
    },
    {
      icon: Clock,
      title: '4. Data Storage, Retention & Security',
      content: (
        <>
          <p className="m-0">
            We retain personal data only for as long as needed to fulfill the purpose for which it was collected, maintain business records, or comply with applicable legal obligations. You may request deletion of inquiry or applicant records at any time.
          </p>
          <p className="m-0">
            Pulse41 applies practical technical and organizational safeguards, including HTTPS/TLS encryption in transit, role-based access controls for administrative systems, least-privilege database policies, and restricted access to uploaded candidate files. No method of internet transmission or electronic storage is completely immune from risk, so we cannot guarantee absolute security.
          </p>
        </>
      ),
    },
    {
      icon: Globe,
      title: '5. International Data Transfers',
      content: (
        <p className="m-0">
          Pulse41 operates a remote-first delivery model serving clients across the United States, the United Kingdom, the European Union, and other international markets. Information submitted through this website may be processed in countries other than your country of residence where our team or cloud infrastructure providers operate. Where required for enterprise engagements, cross-border transfer mechanisms and data residency preferences are addressed in a separate{' '}
          <Link href="/dpa" className="text-[#2563EB] hover:underline">
            Data Processing Agreement (DPA)
          </Link>
          .
        </p>
      ),
    },
    {
      icon: CheckCircle2,
      title: '6. Your Privacy Rights',
      content: (
        <>
          <p className="m-0">
            Depending on your location—including applicable US state privacy laws (such as California, Virginia, Colorado, and similar statutes) as well as GDPR and UK GDPR where applicable—you may have the right to:
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>Request confirmation of whether we hold personal information about you and receive a copy.</li>
            <li>Request correction of inaccurate or incomplete personal information.</li>
            <li>Request deletion of your personal information, subject to lawful retention exceptions.</li>
            <li>Opt out of marketing or newsletter communications at any time.</li>
            <li>Object to or request restriction of certain processing activities where provided by applicable law.</li>
          </ul>
          <p className="m-0">
            To submit a privacy request, email <strong className="text-slate-900">contact@pulse41.com</strong> with the subject line &ldquo;Privacy Request.&rdquo; We may verify your identity before completing requests.
          </p>
        </>
      ),
    },
    {
      icon: Shield,
      title: '7. Cookies, Children’s Privacy & Policy Updates',
      content: (
        <>
          <p className="m-0">
            For details on cookies and similar technologies, please review our{' '}
            <Link href="/cookies" className="text-[#2563EB] hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
          <p className="m-0">
            Pulse41’s website and services are intended for business professionals and are not directed to individuals under 16 years of age. We do not knowingly collect personal data from children. We may update this Privacy Policy periodically and will revise the &ldquo;Last Updated&rdquo; date above when changes are published.
          </p>
        </>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/privacy"
      eyebrow="LEGAL & PRIVACY"
      title="Privacy Policy"
      subtitle="This Privacy Policy explains how Pulse41 collects, uses, stores, and protects personal and business information submitted through pulse41.com."
      sections={sections}
      contactHeading="Privacy Inquiries & Data Requests"
      contactBody="To request access, correction, or deletion of your information, or to ask about how Pulse41 handles data during a client engagement, contact us:"
    />
  )
}
