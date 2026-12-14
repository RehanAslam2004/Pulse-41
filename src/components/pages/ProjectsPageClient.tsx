"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import DimensionalWorkflowHero, {
  type ScrollExperienceContent,
} from "@/components/ui/dimensional-workflow-hero";
import { ProjectShowcase, type ShowcaseItem } from "@/components/ui/project-showcase";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Calendar, GitBranch, Target } from "lucide-react";
import { fallbackProjects, projectTypeLabels } from "@/content/projects";
import type { ProjectItem } from "@/lib/supabase/queries";

/* ── 1. Pulse41 3-Chapter Dimensional Workflow Hero Content ─────────── */
const PULSE41_WORKFLOW_HERO_CONTENT: ScrollExperienceContent = {
  ariaLabel: "How Pulse41 builds software, AI systems, and business automation",
  skip: { label: "Skip to demonstration projects", target: "#project-library" },
  intro: {
    eyebrow: "PULSE41 · SELECTED WORK",
    title: {
      lines: ["Practical software.", "Built for operations."],
    },
    description: [
      "Custom web applications, AI voice receptionists, and CRM workflows engineered for US businesses and international teams.",
    ],
    cta: "Explore workflows",
  },
  chapters: [
    {
      kind: "workflow",
      name: "AI Voice & Receptionist",
      tag: "INBOUND CALL HANDLING",
      title: ["Every call answered.", "Instant live transfer."],
      description:
        "Answer business calls around the clock, respond using approved company information, schedule appointments, or transfer callers directly to your team.",
      color: "#3B82F6",
      panelLabel: "Voice workflow",
      footerLabel: "Business-hour and after-hours call routing",
      steps: [
        {
          title: "Inbound caller connects",
          body: "Calls are answered immediately during peak volume or after hours.",
        },
        {
          title: "Intent & FAQ handling",
          body: "Captures caller requirements and answers approved service questions.",
        },
        {
          title: "Schedule or transfer",
          body: "Books directly into your calendar and logs to CRM, or transfers live.",
        },
      ],
      status: "Approved knowledge base",
      diagram: {
        nodes: [
          {
            icon: "phone-call",
            label: "Inbound call",
            caption: "BUSINESS LINE",
            x: 5,
            y: 34,
            step: 0,
            color: "#0F172A",
          },
          {
            icon: "bot",
            label: "AI receptionist",
            caption: "INTENT & FAQ",
            x: 36,
            y: 34,
            step: 1,
            color: "#334155",
          },
          {
            icon: "calendar",
            label: "Book & log CRM",
            caption: "SLOT CONFIRMED",
            x: 72,
            y: 16,
            step: 2,
            color: "#0F172A",
          },
          {
            icon: "user-round",
            label: "Live transfer",
            caption: "STAFF HANDOFF",
            x: 72,
            y: 58,
            step: 2,
            color: "#475569",
          },
        ],
        edges: [
          { from: 0, to: 1 },
          { from: 1, to: 2 },
          { from: 1, to: 3 },
        ],
        gradient: ["#3B82F6", "#93C5FD", "#3B82F6"],
        note: "INBOUND CALL ROUTING · QUALIFICATION & ESCALATION",
      },
    },
    {
      kind: "workflow",
      name: "CRM & Sales Automation",
      tag: "OPERATIONAL WORKFLOWS",
      title: ["Connected pipelines.", "No manual re-entry."],
      description:
        "Replace repetitive spreadsheet updates with structured webhooks that validate leads, sync CRM stages, and assign follow-up tasks automatically.",
      color: "#3B82F6",
      panelLabel: "CRM pipeline",
      footerLabel: "Rule-based routing and audit logs",
      steps: [
        {
          title: "Lead enters pipeline",
          body: "Website forms, inbound calls, or outbound campaigns trigger intake.",
        },
        {
          title: "Validate & deduplicate",
          body: "Verifies required fields and applies territory or service routing rules.",
        },
        {
          title: "Sync CRM & notify owner",
          body: "Creates the deal record, schedules follow-ups, and notifies sales.",
        },
      ],
      status: "Routing rules active",
      diagram: {
        nodes: [
          {
            icon: "mail",
            label: "New inquiry",
            caption: "WEB OR CAMPAIGN",
            x: 5,
            y: 20,
            step: 0,
            color: "#0F172A",
          },
          {
            icon: "shield-check",
            label: "Validate rules",
            caption: "DEDUPE & ROUTE",
            x: 36,
            y: 20,
            step: 1,
            color: "#334155",
          },
          {
            icon: "database",
            label: "Sync CRM stage",
            caption: "RECORD UPDATED",
            x: 71,
            y: 20,
            step: 2,
            color: "#0F172A",
          },
          {
            icon: "bell",
            label: "Notify sales rep",
            caption: "TASK ASSIGNED",
            x: 36,
            y: 64,
            step: 2,
            color: "#475569",
          },
        ],
        edges: [
          { from: 0, to: 1 },
          { from: 1, to: 2 },
          { from: 1, to: 3, out: "bottom", in: "top" },
        ],
        gradient: ["#3B82F6", "#93C5FD", "#3B82F6"],
        note: "AUTOMATED LEAD INTAKE · SYNCHRONIZED CRM WORKFLOW",
      },
    },
    {
      kind: "build",
      name: "Websites & Custom Software",
      tag: "SOFTWARE ENGINEERING",
      title: ["Modern web software.", "Built to last."],
      description:
        "Corporate websites, customer portals, and custom business applications engineered with clean database schemas and maintainable TypeScript.",
      color: "#3B82F6",
      steps: [
        {
          title: "Structured data model",
          body: "Clean relational schemas, access controls, and typed APIs.",
        },
        {
          title: "Application engineering",
          body: "Responsive interfaces built around real business workflows.",
        },
        {
          title: "Launch & maintenance",
          body: "Deployed with technical SEO, analytics, and ongoing support.",
        },
      ],
      status: "Schema to production UI",
      footer: "Corporate websites · Customer portals · Custom business software",
    },
  ],
  navLabel: "Select a capability workflow",
  footer: {
    disclaimer: "ILLUSTRATIVE WORKFLOWS · DEMONSTRATIONS IN DEVELOPMENT",
    scrollHint: "SCROLL TO EXPLORE",
  },
};

/* ── 2. Restrained Executive UI Preview Frames for the 5 Demonstrations ─ */
function buildProjectPreview(project: ProjectItem): React.ReactNode | undefined {
  switch (project.slug) {
    case "ai-business-receptionist":
      return (
        <div className="h-full w-full bg-[#1E293B] text-[#F8FAFC] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-700/80">
            <span className="text-xs font-semibold tracking-wide text-[#F8FAFC]">
              Pulse41 Voice Receptionist
            </span>
            <span className="text-[10px] font-mono text-[#93C5FD]">
              INBOUND CALL · 00:42
            </span>
          </div>

          <div className="space-y-2.5 my-auto py-3">
            <div className="p-3 rounded-lg bg-[#0F172A]/60 border border-slate-700/70 text-xs text-[#CBD5E1]">
              <span className="text-[10px] font-mono text-slate-400 block mb-1">
                CALLER
              </span>
              &ldquo;Hi, do you service commercial properties in Dallas and can someone inspect our system this week?&rdquo;
            </div>
            <div className="p-3 rounded-lg bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-xs text-[#F8FAFC]">
              <span className="text-[10px] font-mono text-[#93C5FD] block mb-1">
                RECEPTIONIST · APPROVED FAQ
              </span>
              &ldquo;Yes, we cover commercial properties across DFW. I can book a site visit for Thursday at 10:00 AM or connect you with dispatch now.&rdquo;
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-700/80 text-[10px]">
            <div className="p-2 rounded bg-[#0F172A]/60">
              <span className="text-slate-400 block">Intent</span>
              <strong className="text-[#F8FAFC] font-medium">Service Inquiry</strong>
            </div>
            <div className="p-2 rounded bg-[#0F172A]/60">
              <span className="text-slate-400 block">CRM Record</span>
              <strong className="text-[#93C5FD] font-medium">Auto-Logged</strong>
            </div>
            <div className="p-2 rounded bg-[#0F172A]/60">
              <span className="text-slate-400 block">Escalation</span>
              <strong className="text-[#F8FAFC] font-medium">Live Transfer</strong>
            </div>
          </div>
        </div>
      );

    case "ai-voice-agent-appointment-booking":
      return (
        <div className="h-full w-full bg-[#F8FAFC] text-[#1E293B] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3.5 border-b border-[#CBD5E1]">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#3B82F6]" />
              <span className="text-xs font-semibold tracking-tight">
                Voice Calendar Scheduler
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#3B82F6]">
              CALENDAR SYNC
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-auto py-3">
            <div className="p-3.5 rounded-lg bg-white border border-[#CBD5E1]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Available Slots
              </div>
              <div className="space-y-1.5 text-xs font-medium">
                <div className="px-2.5 py-1.5 rounded bg-[#F8FAFC] text-slate-600 flex justify-between">
                  <span>Thu · 09:30 AM</span>
                  <span className="text-slate-400">Open</span>
                </div>
                <div className="px-2.5 py-1.5 rounded bg-[#3B82F6] text-white flex justify-between">
                  <span>Thu · 11:00 AM</span>
                  <span>Booked</span>
                </div>
                <div className="px-2.5 py-1.5 rounded bg-[#F8FAFC] text-slate-600 flex justify-between">
                  <span>Fri · 02:00 PM</span>
                  <span className="text-slate-400">Open</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#1E293B] text-[#F8FAFC] flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#93C5FD] mb-1">
                  Qualification
                </div>
                <div className="text-xs font-semibold mb-2">Consultation Confirmed</div>
                <ul className="space-y-1 text-[11px] text-[#CBD5E1]">
                  <li>• Service scope verified</li>
                  <li>• Calendar invite sent</li>
                  <li>• Reminder queued</li>
                </ul>
              </div>
              <div className="text-[10px] font-mono text-[#93C5FD] pt-2 border-t border-slate-700">
                status: synced_to_crm
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-[#CBD5E1]">
            <span>Automated scheduling</span>
            <span className="font-medium text-[#1E293B]">CRM &amp; Calendar Connected</span>
          </div>
        </div>
      );

    case "modern-business-website":
      return (
        <div className="h-full w-full bg-white text-[#1E293B] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3 border-b border-[#CBD5E1]">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#CBD5E1]" />
              <span className="size-2 rounded-full bg-[#CBD5E1]" />
              <span className="size-2 rounded-full bg-[#CBD5E1]" />
            </div>
            <div className="px-3 py-1 rounded bg-[#F8FAFC] border border-[#CBD5E1]/70 text-[10px] font-mono text-slate-600">
              https://yourbusiness.com
            </div>
            <span className="text-[10px] font-mono text-[#3B82F6]">SSR · SEO</span>
          </div>

          <div className="my-auto py-3">
            <div className="rounded-xl p-5 bg-[#1E293B] text-[#F8FAFC]">
              <div className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#93C5FD] mb-1.5">
                CORPORATE WEB PLATFORM
              </div>
              <div className="text-base sm:text-lg font-bold leading-snug mb-2">
                Fast, Conversion-Focused Business Website
              </div>
              <p className="text-[11px] text-[#CBD5E1] mb-3.5 max-w-sm">
                Server-rendered Next.js architecture with structured schema, mobile responsiveness, and direct CRM lead capture.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#3B82F6] text-white text-[11px] font-semibold">
                <span>Request Consultation</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2 text-[10.5px]">
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1]">
              <span className="text-slate-400 block">Architecture</span>
              <strong className="text-[#1E293B] font-semibold">Next.js SSR</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1]">
              <span className="text-slate-400 block">Search</span>
              <strong className="text-[#1E293B] font-semibold">JSON-LD Schema</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1]">
              <span className="text-slate-400 block">Lead Capture</span>
              <strong className="text-[#3B82F6] font-semibold">CRM Connected</strong>
            </div>
          </div>
        </div>
      );

    case "crm-business-workflow-automation":
      return (
        <div className="h-full w-full bg-[#1E293B] text-[#F8FAFC] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-700/80">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#93C5FD]" />
              <span className="text-xs font-semibold">Lead-to-Onboarding Pipeline</span>
            </div>
            <span className="text-[10px] font-mono text-[#93C5FD]">webhook_sync: active</span>
          </div>

          <div className="space-y-2.5 my-auto py-3">
            {[
              { step: "01", title: "Web Form & Call Intake", status: "Validated" },
              { step: "02", title: "CRM Contact & Deal Stage Created", status: "Synced" },
              { step: "03", title: "Account Owner & Follow-Up Assigned", status: "Dispatched" },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between p-3 rounded-lg bg-[#0F172A]/60 border border-slate-700/70"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-[#93C5FD]">
                    {row.step}
                  </span>
                  <span className="text-xs font-medium text-[#F8FAFC]">{row.title}</span>
                </div>
                <span className="text-[10.5px] font-mono text-[#93C5FD]">{row.status}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-700/80 text-[11px] text-[#CBD5E1]">
            <span>Eliminates manual spreadsheet entry</span>
            <span className="text-[#F8FAFC] font-medium">Audit Log Enabled</span>
          </div>
        </div>
      );

    case "lead-generation-sales-process-demo":
      return (
        <div className="h-full w-full bg-[#F8FAFC] text-[#1E293B] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3 border-b border-[#CBD5E1]">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#3B82F6]" />
              <span className="text-xs font-semibold">B2B Outbound &amp; SDR Pipeline</span>
            </div>
            <span className="text-[10px] font-mono text-[#3B82F6]">
              MULTI-CHANNEL
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            {[
              { stage: "1. Research", items: ["Target accounts", "Decision-makers", "Verified contacts"] },
              { stage: "2. Outreach", items: ["Outbound calling", "Email sequences", "LinkedIn follow-up"] },
              { stage: "3. Handoff", items: ["Qualified need", "Calendar booked", "CRM notes logged"] },
            ].map((col, idx) => (
              <div
                key={col.stage}
                className={`p-3 rounded-lg border ${
                  idx === 2
                    ? "bg-[#1E293B] text-[#F8FAFC] border-slate-700"
                    : "bg-white text-[#1E293B] border-[#CBD5E1]"
                }`}
              >
                <div
                  className={`text-[10.5px] font-semibold mb-2 ${
                    idx === 2 ? "text-[#93C5FD]" : "text-[#3B82F6]"
                  }`}
                >
                  {col.stage}
                </div>
                <ul
                  className={`space-y-1.5 text-[11px] ${
                    idx === 2 ? "text-[#CBD5E1]" : "text-slate-600"
                  }`}
                >
                  {col.items.map((it) => (
                    <li key={it}>• {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-[#CBD5E1] text-[11px] text-slate-500">
            <span>US &amp; International B2B Prospecting</span>
            <span className="font-medium text-[#1E293B]">Weekly Pipeline Reporting</span>
          </div>
        </div>
      );

    default:
      return undefined;
  }
}

function formatSubtitle(project: ProjectItem): string {
  const typeLabel = projectTypeLabels[project.projectType] || "Demonstration";
  if (project.status === "in-development") {
    return `${typeLabel} · In Development — ${project.divisionLabel}`;
  }
  return `${typeLabel} — ${project.divisionLabel}`;
}

export function ProjectsPageClient({ projects }: { projects?: ProjectItem[] } = {}) {
  const allProjects = useMemo(() => {
    return projects && projects.length > 0 ? projects : fallbackProjects;
  }, [projects]);

  const showcaseItems: ShowcaseItem[] = useMemo(() => {
    return allProjects.map((project) => {
      const customPreview = buildProjectPreview(project);
      return {
        name: project.title,
        designation: formatSubtitle(project),
        quote: project.summary,
        preview: customPreview,
        src: customPreview ? undefined : project.coverImageUrl,
        link: `/projects/${project.slug}`,
      };
    });
  }, [allProjects]);

  return (
    <div className="bg-white min-h-screen text-[#0F172A]">
      {/* ── 1. 3D DIMENSIONAL WORKFLOW HERO ──────────────────────────── */}
      <DimensionalWorkflowHero
        content={PULSE41_WORKFLOW_HERO_CONTENT}
        accent="#3B82F6"
        motion={{ viewportsPerChapter: 0.9, maxChapterScroll: 820, scrub: 0.5 }}
      />

      {/* ── 2. DEMONSTRATION PROJECTS SHOWCASE ───────────────────────── */}
      <section
        id="project-library"
        tabIndex={-1}
        className="scroll-mt-20 py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#CBD5E1]/70 outline-none"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectShowcase
            testimonials={showcaseItems}
            buttonInscriptions={{
              previousButton: "Previous",
              nextButton: "Next",
              openWebAppButton: "View Project",
            }}
          />
        </div>
      </section>

      {/* ── 3. EXECUTIVE CONSULTATION CTA ────────────────────────────── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="rounded-2xl bg-[#1E293B] text-[#F8FAFC] p-8 sm:p-12 lg:p-14 border border-slate-700/80 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#93C5FD] mb-3">
                  START A PROJECT
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] mb-2.5 leading-snug">
                  Need custom software, AI voice systems, or CRM automation?
                </h2>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed m-0">
                  Speak with our US and Pakistan delivery team to define scope, timelines, and deliverables in writing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors no-underline"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 border border-[#CBD5E1]/30 text-[#F8FAFC] font-semibold text-sm transition-colors no-underline"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
