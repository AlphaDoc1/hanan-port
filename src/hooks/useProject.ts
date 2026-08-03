import { useEffect, useState } from 'react'

import { filterMockProjects, getMockProjectBySlug, getProjectNeighbors, normalizeProject } from '@/lib/projectData'
import { supabase, supabaseConfigured } from '@/lib/supabase'
import type { Project } from '@/types'

export function useProject(slug?: string) {
  const [project, setProject] = useState<Project | null>(null)
  const [previousProject, setPreviousProject] = useState<Project | null>(null)
  const [nextProject, setNextProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadProject = async () => {
      if (!slug) {
        setProject(null)
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      if (!supabaseConfigured || !supabase) {
        const mockProject = getMockProjectBySlug(slug)
        const neighbors = mockProject
          ? getProjectNeighbors(mockProject.id, filterMockProjects({ includeUnpublished: false }))
          : { previous: null, next: null }

        if (!cancelled) {
          setProject(mockProject)
          setPreviousProject(neighbors.previous)
          setNextProject(neighbors.next)
          setLoading(false)
        }
        return
      }

      const { data, error: projectError } = await supabase
        .from('projects')
        .select('*, client:clients(*), project_media(*)')
        .eq('slug', slug)
        .maybeSingle()

      if (projectError) {
        if (!cancelled) {
          setError(projectError.message)
          setLoading(false)
        }
        return
      }

      if (!data) {
        if (!cancelled) {
          setProject(null)
          setLoading(false)
        }
        return
      }

      const normalizedProject = normalizeProject(data)
      const { data: neighborsData } = await supabase
        .from('projects')
        .select('*, client:clients(*)')
        .eq('is_published', true)
        .order('display_order', { ascending: true })

      const neighbors = getProjectNeighbors(
        normalizedProject.id,
        (neighborsData ?? []).map((item) => normalizeProject({ ...item, project_media: [] })),
      )

      if (!cancelled) {
        setProject(normalizedProject)
        setPreviousProject(neighbors.previous)
        setNextProject(neighbors.next)
        setLoading(false)
      }
    }

    void loadProject()

    return () => {
      cancelled = true
    }
  }, [slug])

  return { project, previousProject, nextProject, loading, error }
}
