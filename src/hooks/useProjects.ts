import { useEffect, useState } from 'react'

import { filterMockProjects, normalizeProject } from '@/lib/projectData'
import { supabase, supabaseConfigured } from '@/lib/supabase'
import type { Project, ProjectCategory } from '@/types'

interface UseProjectsOptions {
  featuredOnly?: boolean
  category?: ProjectCategory | 'all'
  includeUnpublished?: boolean
  limit?: number
}

export function useProjects(options: UseProjectsOptions = {}) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadProjects = async () => {
      setLoading(true)
      setError(null)

      if (!supabaseConfigured || !supabase) {
        if (!cancelled) {
          setProjects(filterMockProjects(options))
          setLoading(false)
        }
        return
      }

      let query = supabase
        .from('projects')
        .select('*, client:clients(*), project_media(*)')
        .order('display_order', { ascending: true })

      if (!options.includeUnpublished) {
        query = query.eq('is_published', true)
      }

      if (options.featuredOnly) {
        query = query.eq('is_featured', true)
      }

      if (options.category && options.category !== 'all') {
        query = query.eq('category', options.category)
      }

      if (options.limit) {
        query = query.limit(options.limit)
      }

      const { data, error: fetchError } = await query

      if (!cancelled) {
        if (fetchError) {
          setError(fetchError.message)
          setProjects(filterMockProjects(options))
        } else {
          setProjects((data ?? []).map(normalizeProject))
        }
        setLoading(false)
      }
    }

    void loadProjects()

    return () => {
      cancelled = true
    }
  }, [options.category, options.featuredOnly, options.includeUnpublished, options.limit])

  return { projects, loading, error }
}
