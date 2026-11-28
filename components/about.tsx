import { SectionHeading, SubHeading } from '@/components/section-heading'

const skills = [
  {
    group: 'Operating Systems & Virtualization',
    items: ['Windows Workstation', 'Windows Server', 'Linux', 'VirtualBox', 'Hyper-V', 'AWS', 'Microsoft Azure'],
  },
  {
    group: 'Networking & Security',
    items: ['TCP/IP', 'DNS', 'DHCP', 'OSI Model', 'VPNs', 'ACLs', 'Windows OS Hardening', 'Endpoint & Network Security'],
  },
  {
    group: 'Troubleshooting & Forensics',
    items: ['Wireshark', 'Autopsy', 'EnCase', 'Microsoft 365', 'Google Workspace', 'Azure DevOps', 'Replit', 'Miro'],
  },
  {
    group: 'AI & Productivity',
    items: ['Gemini', 'Claude', 'ChatGPT'],
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <SectionHeading eyebrow="04 — About" title="About me" id="about-title" />

        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div className="flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              {"I'm"} a cybersecurity student finishing my Bachelor of Science in Cybersecurity
              with a minor in Criminal Justice.
            </p>
            <p>
              My work centers on understanding how systems behave and why they break. Whether {"it's"}{' '}
              hardening a Windows machine, building isolated virtual labs, or tracing an anomaly
              through a packet capture, I enjoy taking ownership of a problem, finding its root
              cause, and delivering a clear resolution.
            </p>
            <p>
              I stay calm under pressure and enjoy explaining technical issues in plain language. I
              also use AI tools to streamline documentation and support better decision-making.
            </p>
          </div>

          <div>
            <SubHeading>Technical Skills</SubHeading>
            <dl className="flex flex-col gap-6">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <dt className="text-sm font-semibold">{skill.group}</dt>
                  <dd className="mt-3">
                    <ul className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
