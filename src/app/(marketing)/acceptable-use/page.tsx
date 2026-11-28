import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldAlert, Ban, Cpu, Lock, AlertTriangle } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Acceptable Use Policy',
  description:
    'Pulse41 Acceptable Use Policy defining permitted use, prohibited conduct, security boundaries, and responsible AI rules across our websites and platforms.',
  openGraph: {
    title: 'Acceptable Use Policy | Pulse41',
    description:
      'Rules for responsible, lawful use of pulse41.com and Pulse41-managed software platforms and services.',
  },
}

export default function AcceptableUsePage() {
  const sections: LegalSection[] = [
    {
      icon: ShieldAlert,
      title: '1. Purpose & Applicability',
      content: (
        <p className="m-0">
          This Acceptable Use Policy (AUP) governs access to <strong className="text-slate-900">pulse41.com</strong>, our inquiry and career portals, and any demonstration environments or software platforms hosted or managed by Pulse41. By using our services, you agree to comply with this policy and all applicable laws.
        </p>
      ),
    },
    {
      icon: Ban,
      title: '2. Prohibited Conduct',
      content: (
        <>
          <p className="m-0">You may not use Pulse41 websites, APIs, or managed platforms to:</p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>Violate any applicable local, national, or international law, regulation, or third-party right.</li>
            <li>Submit fraudulent, misleading, defamatory, harassing, or unlawful content through contact, quote, or career forms.</li>
            <li>Send unsolicited bulk communications (spam), phishing material, or automated form submissions.</li>
            <li>Infringe intellectual property, trade secrets, confidentiality obligations, or privacy rights of Pulse41 or any third party.</li>
          </ul>
        </>
      ),
    },
    {
      icon: Lock,
      title: '3. Security & Infrastructure Integrity',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>Do not attempt to probe, scan, reverse-engineer, bypass authentication, or test vulnerabilities of Pulse41 infrastructure without explicit prior written authorization.</li>
          <li>Do not introduce malware, ransomware, trojans, denial-of-service traffic, or automated scrapers that degrade platform availability.</li>
          <li>Do not share or misuse administrative credentials or attempt unauthorized access to another organization’s workspace or data.</li>
        </ul>
      ),
    },
    {
      icon: Cpu,
      title: '4. Responsible Use of AI & Automation Environments',
      content: (
        <p className="m-0">
          Where Pulse41 provides access to AI assistants, demos, or hosted automation environments, users must not submit unlawful material, attempt prompt-injection attacks aimed at extracting unauthorized system data, or use generated outputs to impersonate individuals, deceive consumers, or make high-risk medical, legal, or financial decisions without qualified human oversight.
        </p>
      ),
    },
    {
      icon: AlertTriangle,
      title: '5. Enforcement & Reporting Violations',
      content: (
        <p className="m-0">
          Pulse41 reserves the right to investigate suspected violations, block abusive traffic, suspend access to hosted environments, or cooperate with lawful authorities where required. To report suspected abuse or a security concern, email <strong className="text-slate-900">contact@pulse41.com</strong>. See also our{' '}
          <Link href="/terms" className="text-[#2563EB] hover:underline">
            Terms &amp; Conditions
          </Link>
          .
        </p>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/acceptable-use"
      eyebrow="LEGAL & GOVERNANCE"
      title="Acceptable Use Policy"
      subtitle="Standards for safe, lawful, and responsible use of Pulse41 websites, forms, portals, and hosted digital platforms."
      sections={sections}
      contactHeading="Report Abuse or Security Concerns"
      contactBody="If you observe a violation of this Acceptable Use Policy or want to report a potential security vulnerability responsibly, contact us:"
    />
  )
}
