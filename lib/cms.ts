import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedProjects() {
  const projects = await cms.getEntries('projects')
  return projects
    .filter((project) => project.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
}
