import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { cms, getPublishedProjects } from '@/lib/cms'
import { SiteFooter } from '@/components/site-footer'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const projects = await getPublishedProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

async function getProject(slug: string) {
  const project = await cms.getEntry('projects', slug)
  if (!project || project.data.status !== 'published') return null
  return project
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = await getProject((await params).slug)
  if (!project) return {}
  return {
    title: `${project.data.title} | Mackenzie Quinn`,
    description: project.data.description,
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const project = await getProject((await params).slug)
  if (!project) notFound()

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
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

      <main className="mx-auto max-w-3xl px-6 py-20">
        <article>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Project</p>
          <h1 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.data.title}
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            {project.data.description}
          </p>

          {project.data.tools && project.data.tools.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools used">
              {project.data.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
          ) : null}

          {project.data.image ? (
            <img
              src={project.data.image}
              alt={`Screenshot from the ${project.data.title} project`}
              className="mt-10 w-full rounded-xl border"
            />
          ) : null}

          <Content markdown={project.body} className="project-prose mt-12 border-t pt-12" />
        </article>
      </main>

      <SiteFooter />
    </>
  )
}
