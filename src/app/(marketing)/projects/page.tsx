import type { Metadata } from 'next'
import { ProjectsPageClient } from '@/components/pages/ProjectsPageClient'
import { getProjects } from '@/lib/supabase/queries'

export const metadata: Metadata = {
  title: 'Projects & Selected Work',
  description:
    'Explore Pulse41 demonstrations in development and selected work spanning AI voice agents, modern websites, CRM automation, and B2B sales workflows.',
  openGraph: {
    title: 'Projects & Selected Work | Pulse41',
    description:
      'Pulse41 demonstrations and selected project work across AI automation, software development, and business growth.',
  },
}

export default async function ProjectsPage() {
  const projects = await getProjects()
  return <ProjectsPageClient projects={projects} />
}
