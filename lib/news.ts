export type NewsPost = {
  date: string
  category: 'Achievement' | 'Learning' | 'Project' | 'Certification'
  title: string
  summary: string
}

// Add new posts to the top of this list. Dates use YYYY-MM-DD.
export const newsPosts: NewsPost[] = [
  {
    date: '2026-11-10',
    category: 'Project',
    title: 'Configuring identity with Microsoft Entra ID',
    summary:
      'I set up Microsoft Entra ID for identity and access management and provisioned AWS accounts using IAM best practices. It taught me why least privilege should be the default from day one.',
  },
  {
    date: '2026-09-22',
    category: 'Learning',
    title: 'Hunting ARP spoofing in Wireshark',
    summary:
      'I captured live traffic in an isolated lab and traced spoofed ARP replies back to their source. Seeing an attack at the packet level made the OSI model click in a whole new way.',
  },
  {
    date: '2026-05-15',
    category: 'Achievement',
    title: "Named to the Dean's List, Spring 2026",
    summary:
      "I earned a spot on the Dean's List while completing coursework in Advanced Information Security and Digital Computer Forensics.",
  },
]
