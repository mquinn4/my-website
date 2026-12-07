import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ProjectEntry } from '@/lib/cms'

export function ProjectCard({
  project,
  headingLevel: Heading = 'h4',
}: {
  project: ProjectEntry
  headingLevel?: 'h2' | 'h3' | 'h4'
}) {
  return (
    <li className="flex flex-col items-start rounded-xl border bg-background p-6">
      <Heading className="font-semibold">{project.data.title}</Heading>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.data.description}
      </p>
      <Link
        href={`/projects/${project.slug}`}
        className="group mt-5 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        See more
        <span className="sr-only">about {project.data.title}</span>
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}
