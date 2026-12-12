'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { ArrowRight, Layers, Sparkles, Clock } from 'lucide-react'
import {
  fallbackProjects,
  projectTypeLabels,
  type ProjectType,
} from '@/content/projects'
import type { ProjectItem } from '@/lib/supabase/queries'

type FilterId = 'ALL' | ProjectType

const TYPE_FILTERS: { id: FilterId; label: string }[] = [
  { id: 'ALL', label: 'All Projects' },
  { id: 'client-project', label: projectTypeLabels['client-project'] },
  { id: 'previous-work', label: projectTypeLabels['previous-work'] },
  { id: 'founder-experience', label: projectTypeLabels['founder-experience'] },
  { id: 'team-experience', label: projectTypeLabels['team-experience'] },
  { id: 'demonstration', label: projectTypeLabels.demonstration },
]

const ENGAGEMENT_FACTS = [
  { value: '5 Steps', label: 'Working Approach', desc: 'Understand through Support & Improve' },
  { value: 'SOW', label: 'Written Scope', desc: 'Clear milestones and responsibilities' },
  { value: 'US + PK', label: 'Operating Model', desc: 'US presence with Pakistan operations' },
  { value: 'Transparent', label: 'Project Labeling', desc: 'Demos & prior work clearly identified' },
]

function formatBadge(project: ProjectItem): string {
  const typeLabel = projectTypeLabels[project.projectType] || 'Demonstration'
  if (project.status === 'in-development') {
    return `${typeLabel} · In Development`
  }
  return typeLabel
}

export function ProjectsPageClient({ projects }: { projects?: ProjectItem[] } = {}) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('ALL')

  const allProjects = useMemo(() => {
    return projects && projects.length > 0 ? projects : fallbackProjects
  }, [projects])

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allProjects.length }
    TYPE_FILTERS.forEach((f) => {
      if (f.id !== 'ALL') {
        counts[f.id] = allProjects.filter((p) => p.projectType === f.id).length
      }
    })
    return counts
  }, [allProjects])

  const visibleFilters = useMemo(() => {
    return TYPE_FILTERS.filter((f) => f.id === 'ALL' || (filterCounts[f.id] ?? 0) > 0)
  }, [filterCounts])

  const filtered = useMemo(() => {
    return activeFilter === 'ALL'
      ? allProjects
      : allProjects.filter((p) => p.projectType === activeFilter)
  }, [allProjects, activeFilter])

  const featured = allProjects.find((p) => p.isFeatured) || allProjects[0]

  return (
    <div className="page-enter bg-white min-h-screen text-slate-900">
      {/* Dark Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-gradient-to-b from-slate-950 via-[#0B132B] to-slate-950 text-white overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[140px] opacity-20 pointer-events-none bg-blue-600" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 pointer-events-none bg-cyan-500" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="max-w-4xl">
              <span className="text-xs font-bold text-blue-400 tracking-[0.2em] uppercase block mb-4">
                Our Expertise / Selected Work
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
                PROJECTS &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                  DEMONSTRATIONS.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal mb-6">
                Explore Pulse41’s demonstration builds currently in development alongside selected work showing how we build AI voice systems, websites, CRM automations, and B2B sales workflows.
              </p>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mb-10">
                Projects are labeled by type. Demonstrations and previous experience are clearly identified and are not presented as Pulse41 client engagements.
              </p>
            </div>
          </Reveal>

          {/* Engagement Facts Strip */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-800/80">
              {ENGAGEMENT_FACTS.map((m) => (
                <div
                  key={m.label}
                  className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800/90 backdrop-blur-sm"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                    {m.value}
                  </div>
                  <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
                    {m.label}
                  </div>
                  <div className="text-xs text-slate-400">{m.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky Project Type Filter Bar */}
      <nav className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-3 no-scrollbar">
            {visibleFilters.map((f) => {
              const count = filterCounts[f.id] ?? 0
              const isActive = activeFilter === f.id

              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-blue-700/80 text-blue-100' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Featured Project Spotlight */}
      {activeFilter === 'ALL' && featured && (
        <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Project
                </span>
                <span className="text-xs text-slate-500 font-medium">{featured.divisionLabel}</span>
              </div>

              <div className="group rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:border-blue-500/50">
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
                      <span className="px-3 py-1 rounded-md bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider">
                        {formatBadge(featured)}
                      </span>
                      <span className="text-slate-400 font-semibold tracking-wider uppercase text-[11px]">
                        {featured.divisionLabel}
                      </span>
                    </div>

                    <Link href={`/projects/${featured.slug}`} className="block group-hover:text-blue-400 transition-colors">
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
                        {featured.title}
                      </h2>
                    </Link>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                      {featured.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {featured.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${featured.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-lg shadow-blue-600/30"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      featured.coverImageUrl ||
                      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80'
                    }
                    alt={`${featured.title} visual preview`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent lg:hidden" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Projects Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {activeFilter === 'ALL'
                  ? 'All Projects & Demonstrations'
                  : projectTypeLabels[activeFilter]}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
              </p>
            </div>
          </div>

          <Reveal type="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-400/80 transition-all duration-300"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block relative h-60 overflow-hidden bg-slate-950"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      project.coverImageUrl ||
                      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80'
                    }
                    alt={`${project.title} visual preview`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-md bg-blue-600/95 backdrop-blur-md text-white font-bold text-[10px] tracking-wider uppercase shadow-sm">
                      {formatBadge(project)}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-blue-300">
                      {project.divisionLabel}
                    </span>
                    {project.status === 'in-development' && (
                      <span className="text-[11px] text-amber-200 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" />
                        In Development
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block group-hover:text-blue-600 transition-colors"
                    >
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-4 tracking-tight">
                        {project.title}
                      </h3>
                    </Link>

                    <div className="space-y-4 mb-6">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                          Challenge
                        </span>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {project.challenge}
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-1">
                          Approach
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                          {project.approach}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-100">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono font-medium text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-blue-600" />
                        {projectTypeLabels[project.projectType]}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group/link"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-[#0B132B] to-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] opacity-20 pointer-events-none bg-blue-600" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <div className="text-xs font-bold tracking-[0.18em] text-blue-400 uppercase mb-4">
              Build With Pulse41
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Have a project or workflow in mind?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Share your business goals and requirements. Our team will review your scope and outline a practical implementation plan.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-blue-600/30"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
