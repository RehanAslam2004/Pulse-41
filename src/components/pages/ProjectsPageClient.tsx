"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import DimensionalWorkflowHero, {
  type ScrollExperienceContent,
} from "@/components/ui/dimensional-workflow-hero";
import { ProjectShowcase, type ShowcaseItem } from "@/components/ui/project-showcase";
import { Reveal } from "@/components/motion/Reveal";
import {
  ArrowRight,
  PhoneCall,
  Calendar,
  Globe,
  GitBranch,
  Target,
  Clock,
  CheckCircle2,
  Info,
} from "lucide-react";
import {
  fallbackProjects,
  projectTypeLabels,
  type ProjectType,
} from "@/content/projects";
import type { ProjectItem } from "@/lib/supabase/queries";

/* ── 1. Pulse41 3-Chapter Dimensional Workflow Hero Content ─────────── */
const PULSE41_WORKFLOW_HERO_CONTENT: ScrollExperienceContent = {
  ariaLabel: "Explore how Pulse41 designs AI, automation, and software systems",
  skip: { label: "Skip interactive workflow to Project Library", target: "#project-library" },
  intro: {
    eyebrow: "OUR EXPERTISE · SELECTED WORK",
    title: {
      lines: ["Built to run.", "Engineered to scale."],
      emphasis: "scale.",
    },
    description: [
      "How Pulse41 connects AI voice receptionists, CRM automation,",
      "and modern web software into practical business systems.",
    ],
    cta: "See how it flows",
    secondaryCta: { label: "Jump to Project Library", href: "#project-library" },
  },
  chapters: [
    {
      kind: "workflow",
      name: "AI Voice & Receptionist",
      tag: "INBOUND CUSTOMER CALLS",
      title: ["Every call answered.", "A human when it matters."],
      description:
        "Handle inbound calls around the clock, answer approved business questions, book appointments, or transfer urgent callers directly to your staff.",
      color: "#2563EB",
      panelLabel: "Voice flow",
      footerLabel: "US business-hour & after-hours routing",
      steps: [
        {
          title: "Inbound caller connects",
          body: "A prospect or customer calls your business line during peak or after-hours.",
        },
        {
          title: "AI receptionist qualifies",
          body: "Greets naturally, answers approved FAQs, and captures caller intent.",
        },
        {
          title: "Book or escalate live",
          body: "Schedules into your calendar and logs to CRM, or transfers to your team.",
        },
      ],
      status: "Approved knowledge grounded",
      diagram: {
        nodes: [
          {
            icon: "phone-call",
            label: "Inbound call",
            caption: "BUSINESS LINE",
            x: 5,
            y: 34,
            step: 0,
            color: "#2563EB",
          },
          {
            icon: "bot",
            label: "AI receptionist",
            caption: "INTENT & FAQ",
            x: 36,
            y: 34,
            step: 1,
            color: "#4F46E5",
          },
          {
            icon: "calendar",
            label: "Book & log CRM",
            caption: "SLOT CONFIRMED",
            x: 72,
            y: 16,
            step: 2,
            color: "#0D9488",
          },
          {
            icon: "user-round",
            label: "Live transfer",
            caption: "NEEDS YOUR TEAM",
            x: 72,
            y: 58,
            step: 2,
            color: "#D97706",
          },
        ],
        edges: [
          { from: 0, to: 1 },
          { from: 1, to: 2 },
          { from: 1, to: 3 },
        ],
        gradient: ["#2563EB", "#4F46E5", "#0D9488"],
        note: "ONE INBOUND CALL · STRUCTURED QUALIFICATION & ROUTING",
      },
    },
    {
      kind: "workflow",
      name: "CRM & Sales Automation",
      tag: "CONNECTED OPERATIONS",
      title: ["One incoming lead.", "Zero manual re-entry."],
      description:
        "Replace spreadsheet copy-paste with reliable webhooks that validate incoming inquiries, update CRM pipelines, and alert account owners immediately.",
      color: "#0284C7",
      panelLabel: "CRM pipeline",
      footerLabel: "Rule-based routing & audit trail",
      steps: [
        {
          title: "Lead enters pipeline",
          body: "A website form, call summary, or outbound campaign triggers the workflow.",
        },
        {
          title: "Validate & enrich",
          body: "Checks required fields, deduplicates contacts, and applies routing rules.",
        },
        {
          title: "Sync CRM & notify owner",
          body: "Creates the deal stage, schedules follow-up tasks, and alerts sales.",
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
            color: "#2563EB",
          },
          {
            icon: "shield-check",
            label: "Validate rules",
            caption: "DEDUPE & SCORE",
            x: 36,
            y: 20,
            step: 1,
            color: "#6366F1",
          },
          {
            icon: "database",
            label: "Sync CRM stage",
            caption: "PIPELINE UPDATED",
            x: 71,
            y: 20,
            step: 2,
            color: "#0D9488",
          },
          {
            icon: "bell",
            label: "Alert sales rep",
            caption: "TASK ASSIGNED",
            x: 36,
            y: 64,
            step: 2,
            color: "#0284C7",
          },
        ],
        edges: [
          { from: 0, to: 1 },
          { from: 1, to: 2 },
          { from: 1, to: 3, out: "bottom", in: "top" },
        ],
        gradient: ["#2563EB", "#6366F1", "#0D9488"],
        note: "ONE LEAD EVENT · SYNCHRONIZED CRM & TEAM ACTION",
      },
    },
    {
      kind: "build",
      name: "Websites & Custom Software",
      tag: "DESIGN, ENGINEERING & INTEGRATION",
      title: ["Modern web software.", "Built around your business."],
      description:
        "Fast corporate websites, customer portals, and custom business applications engineered with clean data models and maintainable TypeScript code.",
      color: "#1D4ED8",
      steps: [
        {
          title: "Model the data",
          body: "Start with clean relational schemas, permissions, and API boundaries.",
        },
        {
          title: "Engineer the application",
          body: "Build responsive, accessible components connected to real workflows.",
        },
        {
          title: "Launch & support",
          body: "Deploy with SEO foundations, analytics, and ongoing maintenance.",
        },
      ],
      status: "Schema to production UI",
      footer: "Corporate websites · Customer portals · Custom business software",
    },
  ],
  finale: {
    eyebrow: "ONE ACCOUNTABLE TECHNOLOGY PARTNER",
    title: {
      lines: ["Practical systems.", "Your team stays in control."],
      emphasis: "Your team stays in control.",
    },
    cta: { label: "Explore Project Library", href: "#project-library" },
  },
  navLabel: "Select a demonstration flow",
  footer: {
    disclaimer: "ILLUSTRATIVE WORKFLOWS · DEMONSTRATIONS IN DEVELOPMENT",
    scrollHint: "SCROLL TO EXPLORE",
  },
};

/* ── 2. Custom UI Preview Frames for the 5 Demonstrations ───────────── */
function buildProjectPreview(project: ProjectItem): React.ReactNode | undefined {
  switch (project.slug) {
    case "ai-business-receptionist":
      return (
        <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold tracking-wide text-slate-200">
                Pulse41 Voice Receptionist
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 border border-blue-400/30 text-[10px] font-mono font-bold text-blue-300">
              INBOUND CALL · 00:42
            </span>
          </div>

          <div className="space-y-2.5 my-auto py-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">
                CALLER
              </span>
              &ldquo;Hi, do you service commercial properties in Dallas and can someone inspect our system this week?&rdquo;
            </div>
            <div className="p-3 rounded-xl bg-blue-600/15 border border-blue-500/30 text-xs text-blue-100">
              <span className="text-[10px] font-mono font-bold text-blue-300 block mb-1">
                AI RECEPTIONIST · FAQ GROUNDED
              </span>
              &ldquo;Yes, we cover commercial properties across DFW. I can book a site visit for Thursday at 10:00 AM or connect you with dispatch now.&rdquo;
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-[10px]">
            <div className="p-2 rounded-lg bg-slate-900">
              <span className="text-slate-400 block">Intent</span>
              <strong className="text-white">Service Inquiry</strong>
            </div>
            <div className="p-2 rounded-lg bg-slate-900">
              <span className="text-slate-400 block">CRM Lead</span>
              <strong className="text-emerald-400">Auto-Logged</strong>
            </div>
            <div className="p-2 rounded-lg bg-slate-900">
              <span className="text-slate-400 block">Escalation</span>
              <strong className="text-blue-300">Ready</strong>
            </div>
          </div>
        </div>
      );

    case "ai-voice-agent-appointment-booking":
      return (
        <div className="h-full w-full bg-[#F8FAFC] text-[#0F172A] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2563EB]" />
              <span className="text-xs font-extrabold tracking-tight">
                Voice Calendar Scheduler
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-bold text-[#2563EB]">
              Two-Way Sync
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-auto py-3">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Available Slots
              </div>
              <div className="space-y-1.5 text-xs font-semibold">
                <div className="px-2.5 py-1.5 rounded-lg bg-slate-50 text-slate-600 flex justify-between">
                  <span>Thu · 09:30 AM</span>
                  <span className="text-slate-400">Open</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#2563EB] text-white flex justify-between shadow-xs">
                  <span>Thu · 11:00 AM</span>
                  <span>Booked ✓</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-slate-50 text-slate-600 flex justify-between">
                  <span>Fri · 02:00 PM</span>
                  <span className="text-slate-400">Open</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0F172A] text-white flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-300 mb-1">
                  Qualification Check
                </div>
                <div className="text-xs font-bold mb-2">Consultation Confirmed</div>
                <ul className="space-y-1 text-[11px] text-slate-300">
                  <li>• Service scope verified</li>
                  <li>• Calendar invite sent</li>
                  <li>• SMS reminder queued</li>
                </ul>
              </div>
              <div className="text-[10px] font-mono text-emerald-400 pt-2 border-t border-slate-800">
                status: synced_to_crm
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200">
            <span>Zero phone tag</span>
            <span className="font-semibold text-[#0F172A]">Automated Reminders Active</span>
          </div>
        </div>
      );

    case "modern-business-website":
      return (
        <div className="h-full w-full bg-white text-[#0F172A] p-5 sm:p-7 flex flex-col justify-between select-none">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-slate-300" />
              <span className="size-2.5 rounded-full bg-slate-300" />
              <span className="size-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="px-3 py-1 rounded-md bg-slate-100 text-[10px] font-mono text-slate-600">
              https://yourbusiness.com
            </div>
            <span className="text-[10px] font-bold text-emerald-600">SEO Ready</span>
          </div>

          {/* Mini Website Hero */}
          <div className="my-auto py-3">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8] text-white">
              <div className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-blue-300 mb-1.5">
                US SERVICE PROVIDER TEMPLATE
              </div>
              <div className="text-base sm:text-lg font-extrabold leading-snug mb-2">
                Fast, Conversion-Focused Web Platform
              </div>
              <p className="text-[11px] text-slate-300 mb-3.5 max-w-sm">
                Server-rendered Next.js architecture with structured schema, mobile clarity, and direct CRM lead forms.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-[11px] font-bold">
                <span>Request Consultation</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2 text-[10.5px]">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block">Architecture</span>
              <strong className="text-slate-900">Next.js SSR</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block">Local Search</span>
              <strong className="text-slate-900">JSON-LD Schema</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-400 block">Lead Capture</span>
              <strong className="text-[#2563EB]">CRM Connected</strong>
            </div>
          </div>
        </div>
      );

    case "crm-business-workflow-automation":
      return (
        <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold">Lead-to-Onboarding Pipeline</span>
            </div>
            <span className="text-[10px] font-mono text-blue-300">webhook_sync: active</span>
          </div>

          <div className="space-y-2.5 my-auto py-3">
            {[
              { step: "01", title: "Web Form & Call Intake", status: "Validated", tone: "text-blue-300" },
              { step: "02", title: "CRM Contact & Deal Stage Created", status: "Synced", tone: "text-emerald-400" },
              { step: "03", title: "Account Owner & Follow-Up Task Assigned", status: "Dispatched", tone: "text-sky-300" },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono font-bold text-blue-400 px-2 py-0.5 rounded bg-blue-500/15">
                    {row.step}
                  </span>
                  <span className="text-xs font-semibold text-slate-100">{row.title}</span>
                </div>
                <span className={`text-[10.5px] font-mono font-bold ${row.tone}`}>{row.status}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            <span>Eliminates manual spreadsheet entry</span>
            <span className="text-white font-semibold">Full Audit Log</span>
          </div>
        </div>
      );

    case "lead-generation-sales-process-demo":
      return (
        <div className="h-full w-full bg-[#F8FAFC] text-[#0F172A] p-5 sm:p-7 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#2563EB]" />
              <span className="text-xs font-extrabold">B2B Outbound &amp; SDR Pipeline</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-bold text-[#2563EB]">
              Multi-Channel
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            {[
              { stage: "1. ICP Research", items: ["Target accounts", "Decision-makers", "Verified contacts"] },
              { stage: "2. Outreach", items: ["Outbound calling", "Email sequences", "LinkedIn touchpoints"] },
              { stage: "3. Handoff", items: ["Qualified need", "Calendar booked", "CRM notes logged"] },
            ].map((col, idx) => (
              <div
                key={col.stage}
                className={`p-3 rounded-xl border ${
                  idx === 2
                    ? "bg-[#0F172A] text-white border-slate-800"
                    : "bg-white text-slate-800 border-slate-200"
                }`}
              >
                <div
                  className={`text-[10.5px] font-extrabold mb-2 ${
                    idx === 2 ? "text-blue-300" : "text-[#2563EB]"
                  }`}
                >
                  {col.stage}
                </div>
                <ul
                  className={`space-y-1.5 text-[11px] ${
                    idx === 2 ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {col.items.map((it) => (
                    <li key={it}>• {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-slate-200 text-[11px] text-slate-500">
            <span>US &amp; International B2B Prospecting</span>
            <span className="font-bold text-[#0F172A]">Weekly Pipeline Reporting</span>
          </div>
        </div>
      );

    default:
      return undefined;
  }
}

type FilterId = "ALL" | ProjectType;

const TYPE_FILTERS: { id: FilterId; label: string }[] = [
  { id: "ALL", label: "All Projects" },
  { id: "client-project", label: projectTypeLabels["client-project"] },
  { id: "previous-work", label: projectTypeLabels["previous-work"] },
  { id: "founder-experience", label: projectTypeLabels["founder-experience"] },
  { id: "team-experience", label: projectTypeLabels["team-experience"] },
  { id: "demonstration", label: projectTypeLabels.demonstration },
];

function formatBadge(project: ProjectItem): string {
  const typeLabel = projectTypeLabels[project.projectType] || "Demonstration";
  if (project.status === "in-development") {
    return `${typeLabel} · In Development`;
  }
  return typeLabel;
}

function getDivisionIcon(slug: string) {
  if (slug.includes("receptionist") || slug.includes("call")) return PhoneCall;
  if (slug.includes("voice") || slug.includes("appointment")) return Calendar;
  if (slug.includes("website")) return Globe;
  if (slug.includes("lead") || slug.includes("sales")) return Target;
  return GitBranch;
}

export function ProjectsPageClient({ projects }: { projects?: ProjectItem[] } = {}) {
  const [activeFilter, setActiveFilter] = useState<FilterId>("ALL");

  const allProjects = useMemo(() => {
    return projects && projects.length > 0 ? projects : fallbackProjects;
  }, [projects]);

  const showcaseItems: ShowcaseItem[] = useMemo(() => {
    return allProjects.map((project) => {
      const customPreview = buildProjectPreview(project);
      return {
        name: project.title,
        designation: project.divisionLabel,
        badge: formatBadge(project),
        quote: `${project.summary} ${project.approach}`,
        tags: project.tech,
        preview: customPreview,
        src: customPreview ? undefined : project.coverImageUrl,
        link: `/projects/${project.slug}`,
      };
    });
  }, [allProjects]);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allProjects.length };
    TYPE_FILTERS.forEach((f) => {
      if (f.id !== "ALL") {
        counts[f.id] = allProjects.filter((p) => p.projectType === f.id).length;
      }
    });
    return counts;
  }, [allProjects]);

  const visibleFilters = useMemo(() => {
    return TYPE_FILTERS.filter((f) => f.id === "ALL" || (filterCounts[f.id] ?? 0) > 0);
  }, [filterCounts]);

  const filtered = useMemo(() => {
    return activeFilter === "ALL"
      ? allProjects
      : allProjects.filter((p) => p.projectType === activeFilter);
  }, [allProjects, activeFilter]);

  return (
    <div className="bg-white min-h-screen text-[#0F172A]">
      {/* ── 1. 3D DIMENSIONAL WORKFLOW HERO (21ST.DEV INSPO) ─────────── */}
      <DimensionalWorkflowHero
        content={PULSE41_WORKFLOW_HERO_CONTENT}
        accent="#2563EB"
        motion={{ viewportsPerChapter: 1.05, maxChapterScroll: 950, scrub: 0.55 }}
      />

      {/* ── 2. INTERACTIVE PROJECT SHOWCASE SPOTLIGHT (21ST.DEV INSPO) ─ */}
      <section
        id="project-library"
        tabIndex={-1}
        className="scroll-mt-20 py-20 sm:py-28 bg-[#F8FAFC] border-y border-slate-200/90 outline-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
              <div className="max-w-2xl">
                <div className="section-label">INTERACTIVE PROJECT SHOWCASE</div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.08] m-0">
                  Demonstration Builds{" "}
                  <span className="text-[#2563EB]">In Development.</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed m-0">
                  Step through our initial demonstration builds across AI voice receptionists, appointment booking, modern business websites, CRM automation, and B2B outbound sales.
                </p>
              </div>

              {/* Truthful Portfolio Classification Note */}
              <div className="lg:max-w-sm p-4 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-3 shadow-2xs">
                <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-600 leading-relaxed m-0">
                  Every entry is labeled by project type. Demonstrations and prior experience are never presented as Pulse41 client deliveries.
                </p>
              </div>
            </div>
          </Reveal>

          <ProjectShowcase
            testimonials={showcaseItems}
            buttonInscriptions={{
              previousButton: "Previous",
              nextButton: "Next",
              openWebAppButton: "View Project Details",
            }}
          />
        </div>
      </section>

      {/* ── 3. FILTERABLE PROJECT DIRECTORY GRID ─────────────────────── */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-slate-200">
            <div>
              <div className="section-label">PROJECT DIRECTORY</div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] m-0">
                {activeFilter === "ALL"
                  ? "All Projects & Demonstrations"
                  : projectTypeLabels[activeFilter]}
              </h2>
              <p className="text-sm text-slate-500 mt-1.5 mb-0">
                Showing {filtered.length} {filtered.length === 1 ? "entry" : "entries"} · Filtered by verified classification
              </p>
            </div>

            {/* Clean Project Type Filter Pills (0-count categories hidden) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {visibleFilters.map((f) => {
                const count = filterCounts[f.id] ?? 0;
                const isActive = activeFilter === f.id;

                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-xl transition-all flex items-center gap-2 cursor-pointer border ${
                      isActive
                        ? "bg-[#0F172A] text-white border-[#0F172A] shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0F172A]"
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                        isActive ? "bg-white/15 text-white" : "bg-white text-slate-500 border border-slate-200/80"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Editorial B2B Project Cards */}
          <Reveal type="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filtered.map((project, idx) => {
              const Icon = getDivisionIcon(project.slug);
              return (
                <article
                  key={project.slug}
                  className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 hover:border-[#2563EB]/60 p-7 sm:p-9 shadow-xs hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
                >
                  <div>
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="size-9 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] block leading-none">
                            {project.divisionLabel}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            PRJ-{String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 group-hover:bg-blue-50 border border-slate-200 group-hover:border-blue-200 text-[11px] font-bold text-slate-700 group-hover:text-[#2563EB] transition-colors">
                        {project.status === "in-development" && (
                          <Clock className="w-3 h-3 text-amber-600" />
                        )}
                        {formatBadge(project)}
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block no-underline group-hover:text-[#2563EB] transition-colors"
                    >
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] group-hover:text-[#2563EB] tracking-tight leading-snug mb-3 transition-colors">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    {/* Key Capabilities List */}
                    {project.capabilities && project.capabilities.length > 0 && (
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 mb-6">
                        <div className="text-[10.5px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                          Capabilities Demonstrated
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
                          {project.capabilities.slice(0, 4).map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-snug"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Footer: Tech Chips + Action Link */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono font-semibold text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">
                        {projectTypeLabels[project.projectType]}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] no-underline"
                      >
                        <span>View Project Specification</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ── 4. CONCISE EXECUTIVE CONSULTATION CTA ────────────────────── */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] text-white p-8 sm:p-14 lg:p-16 border border-slate-800 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#2563EB]/20 blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-2xl">
                <div className="text-xs font-bold tracking-[0.18em] text-blue-400 uppercase mb-3">
                  BUILD WITH PULSE41
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3 leading-tight">
                  Have a workflow, AI agent, or web platform to build?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed m-0">
                  Share your goals with our US and Pakistan delivery team. We scope projects clearly in writing with practical milestones and transparent communication.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3.5 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm transition-all shadow-lg shadow-blue-600/25 no-underline"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-slate-700 text-white font-semibold text-sm transition-all no-underline"
                >
                  <span>Explore 9 Divisions</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
