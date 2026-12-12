import type { Metadata } from 'next'
import { HomePageClient } from '@/components/pages/HomePageClient'
import { getIndustries, getBlogPosts, getProjects } from '@/lib/supabase/queries'

export const metadata: Metadata = {
  title: 'Pulse41 — Technology. AI. Business Growth.',
  description:
    'Pulse41 is a US-focused technology and business solutions company combining software development, AI automation, digital marketing, call center operations, and international business development.',
  openGraph: {
    title: 'Pulse41 — Technology. AI. Business Growth.',
    description:
      'We combine US market experience, technical expertise, and global operational capabilities to help businesses grow, innovate, and scale.',
    url: 'https://pulse41.com',
  },
}

export default async function HomePage() {
  const [industries, blogPosts, projects] = await Promise.all([
    getIndustries(),
    getBlogPosts(),
    getProjects(),
  ])

  return (
    <HomePageClient
      industriesData={industries}
      blogPostsData={blogPosts}
      projectsData={projects}
    />
  )
}
