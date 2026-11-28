import type { Metadata } from 'next'
import Link from 'next/link'
import { Database, Shield, Users, Globe, Bell, Trash2 } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Data Processing Agreement (DPA)',
  description:
    'Pulse41 B2B Data Processing Agreement (DPA) overview detailing processor obligations, security controls, sub-processors, and data return for enterprise clients.',
  openGraph: {
    title: 'Data Processing Agreement (DPA) | Pulse41',
    description:
      'Understand how Pulse41 governs client personal data processing under executed B2B software and managed service agreements.',
  },
}

export default function DpaPage() {
  const sections: LegalSection[] = [
    {
      icon: Database,
      title: '1. Scope & Roles of the Parties',
      content: (
        <p className="m-0">
          When Pulse41 processes personal data on behalf of a business client while delivering contracted software engineering, AI, cloud, or managed services, the client acts as the <strong className="text-slate-900">Data Controller</strong> (or Business) and Pulse41 acts as the <strong className="text-slate-900">Data Processor</strong> (or Service Provider). This page summarizes our standard B2B Data Processing Agreement framework; binding terms take effect upon mutual execution of a formal DPA attached to a client MSA or SOW.
        </p>
      ),
    },
    {
      icon: Shield,
      title: '2. Documented Instructions & Confidentiality',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>Pulse41 processes client personal data solely on documented client instructions as necessary to perform the agreed services.</li>
          <li>Pulse41 does not sell, retain, use, or disclose client personal data for any purpose outside the direct business relationship defined in the SOW.</li>
          <li>Personnel and authorized contractors accessing client environments are bound by written confidentiality obligations and least-privilege access controls.</li>
        </ul>
      ),
    },
    {
      icon: Users,
      title: '3. Technical & Organizational Security Measures',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>Encrypted transmission (HTTPS/TLS) and encrypted storage controls across cloud environments.</li>
          <li>Role-based access control (RBAC), multi-factor authentication (MFA), and managed secrets without hardcoded credentials in source control.</li>
          <li>Logical environment separation between development, staging, and production workloads, with avoidance of live personal data in non-production testing wherever feasible.</li>
          <li>Documented change control, dependency patching, and audit logging aligned to project scope.</li>
        </ul>
      ),
    },
    {
      icon: Globe,
      title: '4. Sub-Processors & International Transfers',
      content: (
        <p className="m-0">
          Any cloud hosting, database, or infrastructure sub-processors used within a client project are disclosed and approved in the SOW or client environment configuration (for example, client-owned AWS, Azure, Google Cloud, Vercel, or Supabase accounts). Where personal data is transferred across borders (such as from the EEA, UK, or US), appropriate contractual safeguards—such as Standard Contractual Clauses (SCCs) or equivalent addenda—are incorporated into the executed DPA as required.
        </p>
      ),
    },
    {
      icon: Bell,
      title: '5. Security Incident Notification & Assistance',
      content: (
        <p className="m-0">
          If Pulse41 becomes aware of a confirmed personal data breach affecting client data under Pulse41’s operational control, we will notify the client without undue delay in accordance with the executed DPA and provide reasonable technical cooperation to support investigation, mitigation, and regulatory notifications. We also assist clients in responding to data subject access, correction, or deletion requests where applicable.
        </p>
      ),
    },
    {
      icon: Trash2,
      title: '6. Data Return, Deletion & Execution',
      content: (
        <p className="m-0">
          Upon termination or completion of a Statement of Work, Pulse41 returns or securely deletes client personal data from Pulse41-controlled systems in accordance with the agreed wind-down schedule, unless retention is required by law. To request a countersigned B2B DPA for your engagement, contact <strong className="text-slate-900">contact@pulse41.com</strong>. For website visitor data, see our{' '}
          <Link href="/privacy" className="text-[#2563EB] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/dpa"
      eyebrow="B2B DATA GOVERNANCE"
      title="Data Processing Agreement (DPA)"
      subtitle="Overview of Pulse41’s B2B data processing safeguards, sub-processor governance, and security commitments for enterprise engagements."
      sections={sections}
      contactHeading="Request an Executed B2B DPA"
      contactBody="Enterprise procurement and privacy teams can request our standard DPA addendum for legal review alongside an MSA or SOW:"
    />
  )
}
