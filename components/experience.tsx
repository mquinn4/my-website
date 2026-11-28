import { SectionHeading, SubHeading } from '@/components/section-heading'

const work = [
  {
    role: 'Cashier & Self Checkout Host',
    org: 'Walmart',
    location: 'Johnstown, PA',
    period: 'Nov 2023 – Present',
    points: [
      'Take ownership of customer inquiries and point-of-sale issues in a fast-paced retail environment, performing initial troubleshooting, resolving register errors, and escalating complex issues promptly.',
      'Deliver consistent, high-quality customer service across front-end and self-checkout stations while maintaining a calm, composed, and articulate demeanor during high-pressure situations.',
    ],
  },
  {
    role: 'Criminal Justice Tutor',
    org: 'University of Pittsburgh at Johnstown',
    location: 'Johnstown, PA',
    period: 'Jan 2026 – Apr 2026',
    points: [
      'Conducted one-on-one tutoring sessions, translating complex concepts into clear, structured explanations and written study documentation tailored to individual student needs.',
    ],
  },
]

const projects = [
  {
    title: 'Windows OS Hardening & Access Control',
    description:
      'Configured and hardened Windows operating systems, implementing local security policies, least-privilege permissions, and Access Control Lists (ACLs) to remediate vulnerabilities.',
  },
  {
    title: 'Hypervisor & Virtual Lab Deployment',
    description:
      'Installed and configured hypervisors and isolated Linux and Windows VM environments using Oracle VirtualBox and Hyper-V for OS diagnostics and security testing.',
  },
  {
    title: 'Network Packet Analysis & Spoofing Diagnostics',
    description:
      'Used Wireshark to capture and inspect network traffic, perform root-cause analysis on protocol anomalies, and evaluate ARP/MAC spoofing vectors.',
  },
  {
    title: 'Cloud & Identity Management Configuration',
    description:
      'Configured Microsoft Entra ID for identity and access management and provisioned AWS accounts using IAM security best practices.',
  },
]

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

export function Experience() {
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
            <SubHeading>Work</SubHeading>
            <ol className="flex flex-col gap-10">
              {work.map((job) => (
                <li key={job.role} className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <p className="text-sm text-muted-foreground md:pt-1">{job.period}</p>
                  <div>
                    <h4 className="text-lg font-semibold">{job.role}</h4>
                    <p className="text-sm text-primary">
                      {job.org} &middot; {job.location}
                    </p>
                    <ul className="mt-4 flex flex-col gap-2 leading-relaxed text-muted-foreground">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary/60"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <SubHeading>Cybersecurity Labs & Projects</SubHeading>
            <ul className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.title} className="rounded-xl border bg-background p-6">
                  <h4 className="font-semibold">{project.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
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
