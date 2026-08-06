import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

import CategoryFilter from '@/components/CategoryFilter'
import ProjectCard from '@/components/ProjectCard'
import { useProjects } from '@/hooks/useProjects'
import type { ProjectCategory } from '@/types'

export default function Work() {
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all')
  const { projects, loading } = useProjects()

  useEffect(() => {
    document.title = 'Work — Peerzada Abdul Hanan'
  }, [])

  const filteredProjects = useMemo(() => {
    if (category === 'all') return projects
    return projects.filter((project) => project.category === category)
  }, [category, projects])

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
      {/* ── HEADER SECTION ─────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pb-16"
      >
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Portfolio</p>
        <div className="my-4 h-0.5 w-16 bg-[#F5A623]" />
        <h1 className="font-display text-5xl font-bold text-[#F5F5F5] md:text-6xl max-w-4xl">
          A working archive of campaigns, edits, and content systems
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-base text-[#888888]">
          Explore short-form video, social storytelling, performance-led campaigns, and visual marketing work built across
          education and global corporate environments.
        </p>
      </motion.section>

      {/* ── CATEGORY FILTER PILLS ──────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-12"
      >
        <CategoryFilter value={category} onChange={setCategory} />
      </motion.section>

      {/* ── RESPONSIVE CSS GRID (3 cols desktop, 2 cols tablet, 1 col mobile) ── */}
      <section className="w-full">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-[#1A1A1A]" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 gap-4 w-full"
          >
            <div className="w-16 h-16 rounded-full border border-[#2A2A2A] flex items-center justify-center">
              <span className="text-2xl">📂</span>
            </div>
            <p className="text-[#888888] text-sm uppercase tracking-widest font-sans">
              No projects in this category yet
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </div>
  )
}
