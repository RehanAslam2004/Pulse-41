import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetailPageClient } from '@/components/pages/ProjectDetailPageClient'
import { getProjectBySlug, getProjects, getAllProjectSlugs } from '@/lib/supabase/queries'

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return { title: 'Project Not Found' }
  }

  return {
    title: `${project.title} | Projects`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Pulse41`,
      description: project.summary,
      url: `https://pulse41.com/projects/${project.slug}`,
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [project, allProjects] = await Promise.all([getProjectBySlug(slug), getProjects()])

  if (!project) {
    notFound()
  }

  return <ProjectDetailPageClient project={project} allProjects={allProjects} />
}
