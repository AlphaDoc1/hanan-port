import { mockProjects } from '@/lib/mockData'
import type { Project, ProjectCategory } from '@/types'

interface ProjectFilters {
  featuredOnly?: boolean
  category?: ProjectCategory | 'all'
  includeUnpublished?: boolean
  limit?: number
}

export function normalizeProject(project: any): Project {
  const client = Array.isArray(project.client) ? project.client[0] : project.client
  const projectMedia = Array.isArray(project.project_media)
    ? [...project.project_media].sort((a, b) => a.display_order - b.display_order)
    : []

  return {
    ...project,
    client,
    project_media: projectMedia,
  }
}

export function filterMockProjects(filters: ProjectFilters = {}) {
  let data = [...mockProjects]

  if (!filters.includeUnpublished) {
    data = data.filter((project) => project.is_published)
  }

  if (filters.featuredOnly) {
    data = data.filter((project) => project.is_featured)
  }

  if (filters.category && filters.category !== 'all') {
    data = data.filter((project) => project.category === filters.category)
  }

  data.sort((a, b) => a.display_order - b.display_order)

  return filters.limit ? data.slice(0, filters.limit) : data
}

export function getMockProjectBySlug(slug: string) {
  return mockProjects.find((project) => project.slug === slug) ?? null
}

export function getProjectNeighbors(currentId: string, projects: Project[]) {
  const ordered = [...projects]
    .filter((project) => project.is_published)
    .sort((a, b) => a.display_order - b.display_order)
  const index = ordered.findIndex((project) => project.id === currentId)

  return {
    previous: index > 0 ? ordered[index - 1] : null,
    next: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null,
  }
}
