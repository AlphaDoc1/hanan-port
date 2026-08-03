import { AnimatePresence, motion } from 'framer-motion'
import Masonry from 'react-masonry-css'
import { useEffect, useMemo, useState } from 'react'

import CategoryFilter from '@/components/CategoryFilter'
import ProjectCard from '@/components/ProjectCard'
import { useProjects } from '@/hooks/useProjects'
import type { ProjectCategory } from '@/types'

const breakpointColumnsObj = {
  default: 3,
  1024: 2,
  640: 1,
}

export default function Work() {
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all')
  const { projects, loading } = useProjects()

  // FIX 17 — page title
  useEffect(() => {
    document.title = 'Work — Peerzada Abdul Hanan'
  }, [])

  // FIX 2 — filter without layout animation (incompatible with Masonry flex columns)
  const filteredProjects = useMemo(() => {
    if (category === 'all') return projects
    return projects.filter((project) => project.category === category)
  }, [category, projects])

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
      <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Portfolio</p>
        <h1 className="mt-4 font-display text-5xl text-[color:var(--text)] md:text-6xl">
          A working archive of campaigns, edits, and content systems
        </h1>
        <p className="mt-4 max-w-2xl text-[color:var(--muted)]">
          Explore short-form video, social storytelling, performance-led campaigns, and visual marketing work built across
          education and global corporate environments.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12"
      >
        <CategoryFilter value={category} onChange={setCategory} />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12"
      >
        {loading ? (
          // Loading skeleton
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-80 animate-pulse rounded-[2rem] bg-[color:var(--card)]" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          // FIX 6 — empty state for filtered category
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] py-24 text-center"
          >
            <p className="text-5xl">📭</p>
            <p className="mt-5 font-display text-2xl text-[color:var(--text)]">
              No projects in this category yet.
            </p>
            <p className="mt-3 text-sm text-[color:var(--muted)]">
              Check back soon or select a different category above.
            </p>
          </motion.div>
        ) : (
          // FIX 2 — removed layout prop; using AnimatePresence + opacity fade instead
          // FIX 19 — masonry-grid / masonry-column classes from index.css for proper gutters
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="masonry-grid"
            columnClassName="masonry-column"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </Masonry>
        )}
      </motion.section>
    </div>
  )
}
