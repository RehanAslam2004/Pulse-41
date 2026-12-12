'use client'

import Link from 'next/link'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar'
import { StickyQuickNav } from '@/components/ui/StickyQuickNav'
import { Reveal } from '@/components/motion/Reveal'
import { projectTypeLabels } from '@/content/projects'
import type { ProjectItem } from '@/lib/supabase/queries'
import {
  CheckCircle2,
  ArrowRight,
  Target,
  Wrench,
  Cpu,
  Layers,
  Clock,
  Info,
} from 'lucide-react'

interface ProjectDetailPageClientProps {
  project: ProjectItem
  allProjects: ProjectItem[]
}

export function ProjectDetailPageClient({
  project,
  allProjects,
}: ProjectDetailPageClientProps) {
  const typeLabel = projectTypeLabels[project.projectType] || 'Demonstration'
  const isInDev = project.status === 'in-development'

  const breadcrumbItems = [
    { label: 'Projects', href: '/projects' },
    { label: project.divisionLabel, href: `/services/${project.division}` },
    { label: project.title },
  ]

  const navSections = [
    { id: 'overview', label: '1. Overview' },
    { id: 'challenge', label: '2. Business Challenge' },
    { id: 'approach', label: '3. Implementation Approach' },
    { id: 'capabilities', label: '4. Capabilities Demonstrated' },
    { id: 'tech-stack', label: '5. Technology Stack' },
    { id: 'contact', label: '6. Discuss a Similar Project' },
    { id: 'related', label: '7. More Projects' },
  ]

  const relatedProjects = allProjects.filter((p) => p.slug !== project.slug)

  return (
    <>
      <ReadingProgressBar />

      {/* Dark Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden bg-gradient-to-b from-slate-950 via-[#0B132B] to-slate-950 border-b border-slate-800 text-white">
        <div className="absolute -top-32 right-1/4 w-[650px] h-[650px] rounded-full blur-[150px] opacity-20 pointer-events-none bg-blue-600" />
        <div className="absolute top-1/2 -left-32 w-[450px] h-[450px] rounded-full blur-[120px] opacity-15 pointer-events-none bg-sky-500" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbItems} className="mb-8 text-slate-400" />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-6 text-xs">
              <span className="px-3 py-1 rounded-md bg-blue-600 text-white font-bold text-[10px] tracking-wider uppercase shadow-sm">
                {typeLabel}
              </span>
              {isInDev && (
                <span className="px-3 py-1 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold text-[10px] tracking-wider uppercase flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  In Development
                </span>
              )}
              <span className="text-slate-600">·</span>
              <Link
                href={`/services/${project.division}`}
                className="text-slate-300 hover:text-blue-300 font-semibold tracking-wider uppercase text-[11px] flex items-center gap-1.5 transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                {project.divisionLabel}
              </Link>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12]">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-8 max-w-3xl">
              {project.summary}
            </p>

            {/* Transparent Disclosure Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                {project.projectType === 'demonstration'
                  ? 'This entry is a Pulse41 demonstration project currently in development. Interactive previews and additional details will be added as builds are finalized. It is not a client case study.'
                  : `Project classification: ${typeLabel}. Clearly labeled so prospective clients know the exact context of the work.`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Reading Canvas */}
      <main className="py-16 sm:py-20 bg-white text-slate-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 self-start">
              <StickyQuickNav sections={navSections} title="Project Sections" variant="light" isSticky />
            </aside>

            <div className="lg:col-span-8 xl:col-span-9 space-y-16">
              {/* 1. Overview */}
              <section id="overview" className="scroll-mt-28">
                {project.coverImageUrl && (
                  <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg mb-8 bg-slate-950 max-h-[420px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImageUrl}
                      alt={`${project.title} visual preview`}
                      className="w-full h-full object-cover max-h-[420px]"
                    />
                  </div>
                )}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                  Project Overview
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {project.solution}
                </p>
              </section>

              {/* 2. Challenge */}
              <section id="challenge" className="scroll-mt-28 p-7 sm:p-9 rounded-3xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5 text-blue-600 font-bold text-xs uppercase tracking-widest mb-3">
                  <Target className="w-4 h-4" />
                  The Business Challenge
                </div>
                <p className="text-base text-slate-700 leading-relaxed">{project.challenge}</p>
              </section>

              {/* 3. Approach */}
              <section id="approach" className="scroll-mt-28 p-7 sm:p-9 rounded-3xl bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2.5 text-blue-600 font-bold text-xs uppercase tracking-widest mb-3">
                  <Wrench className="w-4 h-4" />
                  Implementation Approach
                </div>
                <p className="text-base text-slate-700 leading-relaxed">{project.approach}</p>
              </section>

              {/* 4. Capabilities */}
              {project.capabilities && project.capabilities.length > 0 && (
                <section id="capabilities" className="scroll-mt-28">
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-6">
                    Capabilities Covered
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
                      >
                        <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-slate-800 leading-snug">{cap}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 5. Tech Stack */}
              <section id="tech-stack" className="scroll-mt-28">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">
                  <Cpu className="w-4 h-4" />
                  Technology &amp; Tools
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {/* 6. CTA */}
              <section
                id="contact"
                className="scroll-mt-28 rounded-3xl bg-gradient-to-br from-slate-950 via-[#0B132B] to-slate-950 text-white p-8 sm:p-12 border border-slate-800"
              >
                <div className="text-xs font-bold tracking-[0.18em] text-blue-400 uppercase mb-3">
                  Discuss Your Project
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
                  Want to build something similar for your business?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7 max-w-2xl">
                  Tell us about your operational requirements and timeline. We will scope a practical implementation tailored to your business.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/services/${project.division}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-slate-700 text-white font-semibold text-sm transition-all"
                  >
                    <span>Explore {project.divisionLabel}</span>
                  </Link>
                </div>
              </section>

              {/* 7. Related Projects */}
              {relatedProjects.length > 0 && (
                <section id="related" className="scroll-mt-28 pt-6 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      More Projects &amp; Demonstrations
                    </h2>
                    <Link
                      href="/projects"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      <span>All Projects</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <Reveal type="stagger" className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {relatedProjects.slice(0, 4).map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/projects/${rel.slug}`}
                        className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all bg-white"
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-2">
                          {projectTypeLabels[rel.projectType]}
                          {rel.status === 'in-development' ? ' · In Development' : ''}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                          {rel.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{rel.summary}</p>
                      </Link>
                    ))}
                  </Reveal>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
