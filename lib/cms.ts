import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export type ProjectEntry = Awaited<ReturnType<typeof getPublishedProjects>>[number]

export async function getPublishedProjects() {
  const projects = await cms.getEntries('projects')
  return projects
    .filter((project) => project.data.status === 'published')
    .sort((a, b) => {
      const dateA = a.data.date ?? ''
      const dateB = b.data.date ?? ''
      if (dateA !== dateB) return dateB.localeCompare(dateA)
      return a.data.order - b.data.order
    })
}

export async function getLatestProjects(limit = 4) {
  const projects = await getPublishedProjects()
  return { projects: projects.slice(0, limit), total: projects.length }
}
