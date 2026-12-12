import type { Metadata } from 'next'
import Link from 'next/link'
import { Scale, Code2, FileCheck, CreditCard, ShieldCheck, AlertTriangle, Gavel } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing use of pulse41.com and commercial software engineering, AI, cloud, and digital consulting engagements with Pulse41.',
  openGraph: {
    title: 'Terms & Conditions | Pulse41',
    description:
      'Review Pulse41 website terms, Statement of Work governance, intellectual property ownership, billing, and limitation of liability.',
  },
}

export default function TermsPage() {
  const sections: LegalSection[] = [
    {
      icon: Scale,
      title: '1. Scope & Acceptance of Terms',
      content: (
        <p className="m-0">
          By accessing or using <strong className="text-slate-900">pulse41.com</strong>, you agree to these Terms &amp; Conditions and our{' '}
          <Link href="/acceptable-use" className="text-[#2563EB] hover:underline">
            Acceptable Use Policy
          </Link>
          . Information published on this website is provided for general informational purposes and does not constitute a binding offer, service-level guarantee, or legal advice.
        </p>
      ),
    },
    {
      icon: Code2,
      title: '2. Professional Services & Statements of Work',
      content: (
        <>
          <p className="m-0">
            All paid software development, AI and automation, digital marketing, call center operations, business development, international trade support, cloud, analytics, and consulting services are governed by a separate written Master Services Agreement (MSA) or Statement of Work (SOW) signed by both Pulse41 and the client.
          </p>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>
              <strong className="text-slate-900">Order of Precedence:</strong> If any term in a mutually executed MSA or SOW conflicts with these general website terms, the signed client agreement controls for that engagement.
            </li>
            <li>
              <strong className="text-slate-900">Deliverables &amp; Acceptance:</strong> Project scope, milestones, review periods, acceptance criteria, and change requests are defined explicitly in the applicable SOW.
            </li>
            <li>
              <strong className="text-slate-900">Outbound Calling &amp; Outreach Services:</strong> Where an engagement includes outbound calling, lead generation, or telemarketing support, campaigns are conducted under client-approved scripts, call lists, and applicable telemarketing rules (such as TCPA/TSR where applicable), with compliance responsibilities allocated explicitly in the signed SOW.
            </li>
            <li>
              <strong className="text-slate-900">International Trade &amp; Export Support:</strong> Pulse41’s exact commercial role (such as business development representative, commission-based sales partner, or sourcing intermediary) is defined per signed agreement and does not constitute a guarantee of supplier performance or buyer purchase commitments.
            </li>
            <li>
              <strong className="text-slate-900">Client Responsibilities:</strong> Timely delivery depends on client provision of agreed requirements, access credentials, third-party accounts, and milestone feedback.
            </li>
          </ul>
        </>
      ),
    },
    {
      icon: FileCheck,
      title: '3. Intellectual Property Rights',
      content: (
        <>
          <ul className="m-0 pl-5 list-disc space-y-1.5">
            <li>
              <strong className="text-slate-900">Website Content:</strong> All text, branding, logos, layouts, and visual materials on pulse41.com belong to Pulse41 or its licensors and may not be copied or redistributed without written permission.
            </li>
            <li>
              <strong className="text-slate-900">Client Deliverables:</strong> Unless otherwise stated in a signed agreement, custom source code and project deliverables created specifically for a client are assigned to the client upon receipt of full payment for the corresponding invoices.
            </li>
            <li>
              <strong className="text-slate-900">Pre-Existing Tools &amp; Open Source:</strong> Pulse41 retains ownership of pre-existing utilities, reusable components, and general engineering know-how. Third-party frameworks and open-source libraries remain subject to their respective licenses.
            </li>
          </ul>
        </>
      ),
    },
    {
      icon: CreditCard,
      title: '4. Fees, Invoicing & Cancellations',
      content: (
        <p className="m-0">
          Commercial fees, milestone deposits, retainer cycles, currency, tax responsibilities, and invoice due dates are specified in each executed proposal or SOW. Third-party cloud hosting, API usage, software licenses, and advertising spend are billed directly by or passed through to the client unless expressly included in writing. Cancellation and refund terms are detailed in our{' '}
          <Link href="/refund-policy" className="text-[#2563EB] hover:underline">
            Refund &amp; Cancellation Policy
          </Link>
          .
        </p>
      ),
    },
    {
      icon: ShieldCheck,
      title: '5. Confidentiality & Third-Party Services',
      content: (
        <p className="m-0">
          Pulse41 treats non-public technical specifications, commercial details, and project materials shared during discovery or delivery as confidential and executes mutual Non-Disclosure Agreements (NDAs) upon request. Where solutions integrate third-party platforms (such as cloud providers, AI model APIs, or CRM systems), those services remain subject to the respective provider’s terms and availability.
        </p>
      ),
    },
    {
      icon: AlertTriangle,
      title: '6. Disclaimers & Limitation of Liability',
      content: (
        <>
          <p className="m-0">
            This website and its informational content are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of any kind, whether express or implied. Pulse41 does not guarantee specific search engine rankings, third-party platform approvals, or commercial revenue outcomes.
          </p>
          <p className="m-0">
            To the maximum extent permitted by applicable law, Pulse41 is not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of profits, revenue, or data arising out of your use of this website. Liability caps for contracted services are governed exclusively by the signed MSA or SOW.
          </p>
        </>
      ),
    },
    {
      icon: Gavel,
      title: '7. Termination, Changes & Dispute Resolution',
      content: (
        <>
          <p className="m-0">
            We may suspend or restrict access to this website if a user violates these Terms or our Acceptable Use Policy. Termination rights for active client projects are governed by the notice and wind-down provisions in the signed SOW.
          </p>
          <p className="m-0">
            Before initiating formal legal proceedings, both parties agree to attempt good-faith informal resolution by contacting <strong className="text-slate-900">contact@pulse41.com</strong>. Governing law and dispute venue for paid engagements are specified in the mutually executed client agreement. We may revise these website terms from time to time by updating the date at the top of this page.
          </p>
        </>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/terms"
      eyebrow="LEGAL & AGREEMENTS"
      title="Terms & Conditions"
      subtitle="These Terms & Conditions govern access to pulse41.com and outline how Pulse41 structures commercial software engineering and consulting engagements."
      sections={sections}
      contactHeading="Commercial & Legal Questions"
      contactBody="To request an NDA, Master Services Agreement, or Statement of Work template for your organization, contact our team:"
    />
  )
}
