import type { Metadata } from 'next'
import Link from 'next/link'
import { RefreshCcw, Layers, Clock, FileCheck, AlertCircle, HelpCircle } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description:
    'Pulse41 Refund and Cancellation Policy covering custom software projects, retainers, dedicated teams, consulting engagements, and digital solutions.',
  openGraph: {
    title: 'Refund & Cancellation Policy | Pulse41',
    description:
      'Transparent cancellation and refund terms by service model for Pulse41 software engineering, AI, cloud, and consulting engagements.',
  },
}

export default function RefundPolicyPage() {
  const sections: LegalSection[] = [
    {
      icon: RefreshCcw,
      title: '1. Overview & Governing Agreements',
      content: (
        <p className="m-0">
          Pulse41 provides custom B2B software engineering, applied AI, cloud infrastructure, digital marketing, and advisory services. Because each engagement is tailored to client requirements, specific payment schedules, notice periods, and refund conditions are governed by the signed Statement of Work (SOW) or Master Services Agreement (MSA). Where not otherwise specified in writing, the principles below apply.
        </p>
      ),
    },
    {
      icon: Layers,
      title: '2. Fixed-Scope Software & Digital Projects',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>
            <strong className="text-slate-900">Project Kickoff Deposits:</strong> Initial mobilization deposits reserve dedicated engineering capacity and initiate discovery. Deposits are non-refundable once project kickoff or discovery work begins.
          </li>
          <li>
            <strong className="text-slate-900">Milestone Payments:</strong> Payments tied to completed, delivered, or client-approved milestones are non-refundable.
          </li>
          <li>
            <strong className="text-slate-900">Cancellation Mid-Project:</strong> Clients may cancel a project in writing according to the notice period in the SOW. Pulse41 will invoice only for work completed and approved third-party costs incurred through the effective cancellation date, and will refund any unearned prepayment for unstarted future milestones.
          </li>
        </ul>
      ),
    },
    {
      icon: Clock,
      title: '3. Dedicated Teams, Retainers & Managed Services',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>
            <strong className="text-slate-900">Recurring Billing Cycles:</strong> Retainers, dedicated engineering pods, staff augmentation, and managed IT support are billed on agreed monthly or bi-weekly cycles.
          </li>
          <li>
            <strong className="text-slate-900">Cancellation Notice:</strong> Unless otherwise stated in the SOW, recurring engagements require advance written cancellation notice (typically 15 to 30 days) prior to the next billing cycle to allow orderly handover and documentation transfer.
          </li>
          <li>
            <strong className="text-slate-900">Completed Hours:</strong> Engineering hours, advisory time, and managed operational coverage already delivered are non-refundable.
          </li>
        </ul>
      ),
    },
    {
      icon: FileCheck,
      title: '4. Consulting, Audits & Configurable Software Packages',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>
            <strong className="text-slate-900">Discovery &amp; Architecture Audits:</strong> Fees for workshops, technical audits, and written specifications are refundable if canceled in writing before work commences, and non-refundable once analysis or deliverables are provided.
          </li>
          <li>
            <strong className="text-slate-900">Configurable Solution Packages &amp; Subscriptions:</strong> Any recurring platform license or hosted subscription offered by Pulse41 is governed by its written subscription order form, including renewal dates and prorated/non-prorated cancellation terms.
          </li>
          <li>
            <strong className="text-slate-900">Third-Party Pass-Through Costs:</strong> Cloud hosting, domain registrations, third-party API credits, licensed software, and paid media budgets purchased on a client’s behalf are subject to the respective vendor’s refund policies and are non-refundable by Pulse41.
          </li>
        </ul>
      ),
    },
    {
      icon: AlertCircle,
      title: '5. Billing Errors & Refund Processing',
      content: (
        <p className="m-0">
          If you believe an invoice was issued in error or a duplicate payment occurred, notify us promptly at <strong className="text-slate-900">contact@pulse41.com</strong> with your invoice number and details. Verified billing errors or approved refunds are returned via the original payment method or applied as an agreed account credit within a reasonable administrative timeframe (typically 7 to 14 business days, subject to banking or processor clearing times).
        </p>
      ),
    },
    {
      icon: HelpCircle,
      title: '6. Related Terms',
      content: (
        <p className="m-0">
          This policy operates alongside our{' '}
          <Link href="/terms" className="text-[#2563EB] hover:underline">
            Terms &amp; Conditions
          </Link>
          . Statutory consumer or commercial rights that cannot be waived under applicable law remain unaffected.
        </p>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/refund-policy"
      eyebrow="LEGAL & COMMERCIAL"
      title="Refund & Cancellation Policy"
      subtitle="Clear cancellation, deposit, and refund guidelines across Pulse41’s fixed-scope projects, retainers, advisory work, and software packages."
      sections={sections}
      contactHeading="Billing & Cancellation Requests"
      contactBody="To request a cancellation, pause a recurring engagement, or resolve an invoicing question, please contact our team in writing:"
    />
  )
}
