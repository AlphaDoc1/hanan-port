import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { withImageTransform } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link to={`/work/${project.slug}`} data-cursor="interactive" className="group mb-6 block overflow-hidden rounded-[2rem]">
      <motion.article
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[color:var(--card)]"
      >
        <img
          src={withImageTransform(project.cover_image_url)}
          alt={project.title}
          loading="lazy"
          className="h-full min-h-[320px] w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85 transition duration-300" />
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 transition duration-300 group-hover:translate-y-0">
          <div className="mb-3 inline-flex rounded-full bg-[color:var(--accent)] px-3 py-1 text-xs uppercase tracking-[0.3em] text-black">
            {project.category}
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl text-[color:var(--text)]">{project.title}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">{project.client?.name ?? 'Independent'}</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[color:var(--accent)]" />
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
