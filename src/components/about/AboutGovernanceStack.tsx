"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  Lock,
  Server,
  CheckCircle2,
  FileCheck2,
  Scale,
  Handshake,
} from "lucide-react";

interface GovernanceRow {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  detail: string;
}

interface GovernanceSlide {
  id: string;
  category: string;
  title: string;
  description: string;
  highlight: string;
  ctaText: string;
  ctaHref: string;
  panelTitle: string;
  rows: GovernanceRow[];
}

const governanceSlides: GovernanceSlide[] = [
  {
    id: "us-delivery-standards",
    category: "Operational Standards",
    title: "US & International Delivery Standards",
    description:
      "Every engagement is structured around US business communication standards, role-based security practices, and written commercial accountability.",
    highlight:
      "Consistent engineering and operational standards across our US presence and Pakistan delivery teams.",
    ctaText: "Explore Services",
    ctaHref: "/services",
    panelTitle: "Delivery & Security Controls",
    rows: [
      {
        icon: Globe2,
        label: "US Business Alignment",
        detail:
          "Structured US business-hour overlap, clear English communication, and practical familiarity with American commercial workflows.",
      },
      {
        icon: Lock,
        label: "Privacy & Data Protection",
        detail:
          "Data mapping, least-privilege access, retention controls, and readiness support for applicable US state and international privacy rules.",
      },
      {
        icon: ShieldCheck,
        label: "Security Engineering",
        detail:
          "Secure SDLC practices, role-based access control, secrets management, vulnerability scanning, and structured release reviews.",
      },
    ],
  },
  {
    id: "continuity-and-hosting",
    category: "Operational Standards",
    title: "Continuity, Accessibility & Cloud Hosting",
    description:
      "We pair coordinated client leadership with reliable hosting practices, accessible interfaces, and transparent outreach governance.",
    highlight:
      "Client-approved cloud regions, documented backups, and consent-aware marketing execution.",
    ctaText: "Discuss Your Project",
    ctaHref: "/contact",
    panelTitle: "Infrastructure & Continuity",
    rows: [
      {
        icon: Server,
        label: "Operational Continuity",
        detail:
          "Coordinated US client leadership backed by dedicated technical, call center, and operational capacity in Pakistan.",
      },
      {
        icon: CheckCircle2,
        label: "WCAG-Aware Accessibility",
        detail:
          "Accessible interface design and testing for public websites, customer portals, and web applications where included in scope.",
      },
      {
        icon: Globe2,
        label: "Data Residency & Hosting",
        detail:
          "Client-approved cloud hosting regions, sub-processor transparency, backup policies, and access controls.",
      },
    ],
  },
  {
    id: "commercial-governance",
    category: "Commercial Governance",
    title: "Clear Scope & Written Commitments",
    description:
      "We set honest boundaries before work begins. Every deliverable, timeline, and commercial role is defined in writing through a mutually executed agreement.",
    highlight:
      "All commercial commitments are established exclusively through a signed Statement of Work (SOW).",
    ctaText: "View Terms & Conditions",
    ctaHref: "/terms",
    panelTitle: "Commercial & Delivery Boundaries",
    rows: [
      {
        icon: FileCheck2,
        label: "Honest Performance Boundaries",
        detail:
          "Pulse41 does not guarantee search rankings, third-party platform approvals, viral reach, or fixed advertising or sales outcomes.",
      },
      {
        icon: Scale,
        label: "Independent Audits & Legal Counsel",
        detail:
          "Formal legal advice, statutory audits, regulated certifications, and licensed penetration testing are handled by qualified independent parties.",
      },
      {
        icon: Handshake,
        label: "Defined Trade & SOW Roles",
        detail:
          "In international trade engagements, our commercial role and all delivery terms are explicitly defined per signed agreement.",
      },
    ],
  },
];

function StackingGovernanceCard({
  slide,
  index,
  total,
  progress,
}: {
  slide: GovernanceSlide;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const isLast = index === total - 1;
  const start = index / total;
  const end = Math.min(1, (index + 1) / total);

  const scale = useTransform(progress, [start, end], [1, isLast ? 1 : 0.94]);
  const opacity = useTransform(progress, [start, end], [1, isLast ? 1 : 0.72]);
  const filter = useTransform(progress, [start, end], ["brightness(1)", isLast ? "brightness(1)" : "brightness(0.95)"]);

  const cardStyle = {
    scale,
    opacity,
    filter,
    "--card-top-desktop": `${92 + index * 20}px`,
    "--card-top-mobile": `${76 + index * 10}px`,
    "--card-z": index + 10,
  } as MotionStyle;

  return (
    <motion.div
      style={cardStyle}
      className="p41-about-stack-sticky rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white border border-[#CBD5E1] p-5 sm:p-9 lg:p-12 shadow-[0_20px_50px_-12px_rgba(30,41,59,0.08),0_1px_3px_rgba(30,41,59,0.04)] will-change-transform"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#3B82F6] uppercase mb-1.5 sm:mb-2.5">
            {slide.category}
          </div>

          <h3 className="text-[22px] sm:text-3xl lg:text-[32px] font-extrabold text-[#1E293B] tracking-tight leading-[1.16] mb-2.5 sm:mb-3.5">
            {slide.title}
          </h3>

          <p className="text-[13.5px] sm:text-base text-slate-600 leading-relaxed mb-3.5 sm:mb-5">
            {slide.description}
          </p>

          <p className="text-xs sm:text-sm font-medium text-[#1E293B] border-l-2 border-[#3B82F6] pl-3 sm:pl-3.5 mb-5 sm:mb-6 leading-snug sm:leading-normal">
            {slide.highlight}
          </p>

          <div>
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 rounded-full text-xs sm:text-sm font-semibold bg-[#1E293B] text-white hover:bg-[#3B82F6] transition-colors no-underline group"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column: Clean Intelligence Dark Slate Panel */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#1E293B] p-4 sm:p-7 text-[#F8FAFC] border border-slate-700/80 shadow-xl">
            <div className="text-xs sm:text-sm font-semibold text-[#F8FAFC] tracking-tight pb-3 mb-3 sm:pb-4 sm:mb-4 border-b border-slate-700/80">
              {slide.panelTitle}
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              {slide.rows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className="flex items-start gap-3 rounded-lg sm:rounded-xl bg-[#0F172A]/60 p-3 sm:p-3.5 border border-slate-700/70"
                  >
                    <div className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#93C5FD]">
                      <Icon size={15} />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-[#F8FAFC] leading-snug">
                        {row.label}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[#CBD5E1] mt-0.5 leading-snug sm:leading-relaxed">
                        {row.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AboutGovernanceStack() {
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      aria-label="Operational Standards and Commercial Governance"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-visible border-y border-[#CBD5E1]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={deckRef}
          className="relative flex flex-col gap-8 sm:gap-10 lg:gap-14 pb-6 sm:pb-12"
        >
          {governanceSlides.map((slide, index) => (
            <StackingGovernanceCard
              key={slide.id}
              slide={slide}
              index={index}
              total={governanceSlides.length}
              progress={smoothProgress}
            />
          ))}
        </div>
      </div>

      <style>{`
        .p41-about-stack-sticky {
          position: sticky;
          top: var(--card-top-mobile);
          z-index: var(--card-z);
        }
        @media (min-width: 1024px) {
          .p41-about-stack-sticky {
            top: var(--card-top-desktop);
          }
        }
      `}</style>
    </section>
  );
}

export default AboutGovernanceStack;
