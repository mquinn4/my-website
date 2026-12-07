import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading, SubHeading } from '@/components/section-heading'
import { getPublishedProjects } from '@/lib/cms'

const education = [
  {
    school: 'University of Pittsburgh at Johnstown',
    degree: 'B.S. in Cybersecurity, Minor in Criminal Justice',
    period: 'Expected Dec 2026',
    honors: "Dean's List Spring 2026",
    coursework:
      'Systems Administration, Information Security, Advanced Information Security, Digital Computer Forensics, Quality Assurance, Project Management',
  },
  {
    school: 'Pennsylvania Highlands Community College',
    degree: 'A.S. in Cybersecurity',
    period: 'May 2023 – Dec 2024',
    honors: "Dean's List Spring 2024, Fall 2024",
    coursework:
      'Networking, Ethical Hacking, Wireshark, Hardware Operating Systems, Linux Operating Systems, Windows Server Management',
  },
]

export async function Experience() {
  const projects = await getPublishedProjects()

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 border-t bg-card"
    >
      <div className="mx-auto max-w-5xl px-6 py-24">
        <SectionHeading eyebrow="02 — Experience" title="My experience" id="experience-title" />

        <div className="flex flex-col gap-16">
          <div>
            <SubHeading>Cybersecurity Labs & Projects</SubHeading>
            <ul className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <li
                  key={project.slug}
                  className="flex flex-col items-start rounded-xl border bg-background p-6"
                >
                  <h4 className="font-semibold">{project.data.title}</h4>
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
              ))}
            </ul>
          </div>

          <div>
            <SubHeading>Education</SubHeading>
            <ol className="flex flex-col gap-10">
              {education.map((item) => (
                <li key={item.school} className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <p className="text-sm text-muted-foreground md:pt-1">{item.period}</p>
                  <div>
                    <h4 className="text-lg font-semibold">{item.school}</h4>
                    <p className="text-sm text-primary">{item.degree}</p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Honors:</span> {item.honors}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">Relevant coursework:</span>{' '}
                      {item.coursework}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
