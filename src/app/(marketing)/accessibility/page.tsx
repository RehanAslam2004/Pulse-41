import type { Metadata } from 'next'
import { Accessibility, CheckCircle2, Monitor, AlertCircle, MessageSquare } from 'lucide-react'
import { LegalPageLayout, type LegalSection } from '@/components/legal/LegalPageLayout'

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'Pulse41 Accessibility Statement outlining our ongoing commitment to accessible web experiences and how to report accessibility barriers on pulse41.com.',
  openGraph: {
    title: 'Accessibility Statement | Pulse41',
    description:
      'Learn about Pulse41 accessibility practices aligned with WCAG 2.1 Level AA principles and how to request assistance.',
  },
}

export default function AccessibilityPage() {
  const sections: LegalSection[] = [
    {
      icon: Accessibility,
      title: '1. Our Commitment to Accessibility',
      content: (
        <p className="m-0">
          Pulse41 is committed to making <strong className="text-slate-900">pulse41.com</strong> accessible and usable for people of all abilities. We treat accessibility as an ongoing engineering responsibility and use the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA as our practical design and development benchmark.
        </p>
      ),
    },
    {
      icon: CheckCircle2,
      title: '2. Measures We Implement',
      content: (
        <ul className="m-0 pl-5 list-disc space-y-1.5">
          <li>Semantic HTML landmarks, structured heading hierarchy, and descriptive ARIA labels across navigation and interactive controls.</li>
          <li>Keyboard-accessible navigation, focus states, and form controls across desktop and mobile views.</li>
          <li>Readable typography and high-contrast foreground/background color pairings across light and dark sections.</li>
          <li>Support for operating-system reduced-motion preferences (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">prefers-reduced-motion</code>) across animated components.</li>
          <li>Responsive layouts designed to remain usable across mobile, tablet, and desktop screen sizes without horizontal scrolling.</li>
        </ul>
      ),
    },
    {
      icon: Monitor,
      title: '3. Compatibility & Assistive Technologies',
      content: (
        <p className="m-0">
          Pulse41 is designed to work with modern, up-to-date web browsers (Chrome, Safari, Firefox, and Edge) and common desktop and mobile assistive technologies. Older browsers or unsupported operating systems may not display all interactive features as intended.
        </p>
      ),
    },
    {
      icon: AlertCircle,
      title: '4. Ongoing Improvement & Limitations',
      content: (
        <p className="m-0">
          While we work to keep all public pages accessible, some third-party embeds, external links, or newly added interactive modules may occasionally fall short of ideal accessibility. We review reported issues promptly and address barriers in regular site updates.
        </p>
      ),
    },
    {
      icon: MessageSquare,
      title: '5. Feedback & Assistance',
      content: (
        <p className="m-0">
          If you experience difficulty accessing any page, form, or document on pulse41.com—or need information in an alternative format—please email <strong className="text-slate-900">contact@pulse41.com</strong> with the subject line &ldquo;Accessibility Feedback,&rdquo; including the page URL and a brief description of the issue.
        </p>
      ),
    },
  ]

  return (
    <LegalPageLayout
      currentPath="/accessibility"
      eyebrow="ACCESSIBILITY"
      title="Accessibility Statement"
      subtitle="Pulse41’s commitment to building an inclusive, keyboard-friendly, and readable web experience across pulse41.com."
      sections={sections}
      contactHeading="Report an Accessibility Barrier"
      contactBody="We welcome feedback on the accessibility of pulse41.com. Contact our team and we will respond promptly:"
    />
  )
}
