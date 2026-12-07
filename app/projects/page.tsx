import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getPublishedProjects } from '@/lib/cms'
import { ProjectCard } from '@/components/project-card'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Cybersecurity Labs & Projects | Mackenzie Quinn',
  description: 'All of my cybersecurity labs and projects, with in-depth write-ups.',
}

export default async function ProjectsPage() {
  const projects = await getPublishedProjects()

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
            Mackenzie Quinn
          </Link>
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to experience
          </Link>
        </div>
      </header>

      <main className="bg-card">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Projects</p>
          <h1 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Cybersecurity Labs & Projects
          </h1>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {`Every lab and project I've worked on, newest first.`}
          </p>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h2" />
            ))}
          </ul>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
