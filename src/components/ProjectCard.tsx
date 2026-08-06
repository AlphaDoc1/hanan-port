import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { withImageTransform } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

function ProjectCardInner({ project }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)

  const isSupabaseImage = (url: string | null | undefined): boolean => {
    if (!url || url.trim() === '') return false
    return url.includes('supabase.co/storage/v1/object/public')
  }

  const hasImage = isSupabaseImage(project.cover_image_url) && !imgError

  return (
    <Link to={`/work/${project.slug}`} style={{ cursor: 'none', display: 'block' }}>
      <div className="group relative overflow-hidden rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[rgba(245,166,35,0.4)] transition-all duration-300">
        {/* Image container — fixed aspect ratio 4/3 */}
        <div className="relative overflow-hidden aspect-[4/3] w-full">
          {hasImage ? (
            <img
              src={project.cover_image_url!}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-[#1A1A1A] flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
              <p className="text-[#888888] text-xs uppercase tracking-widest font-sans">No Image Yet</p>
            </div>
          )}

          {/* Dark overlay slides up on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Category badge top left */}
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F5A623] text-black">
              {project.category}
            </span>
          </div>

          {/* Hover content — slides up from bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <p className="text-white/70 text-sm line-clamp-2">{project.short_description}</p>
            <div className="flex items-center gap-2 mt-3 text-[#F5A623] text-sm font-medium">
              <span>View Case Study</span>
              <span>→</span>
            </div>
          </div>
        </div>

        {/* Card footer — always visible */}
        <div className="p-5">
          <h3 className="text-white font-display text-xl font-bold leading-tight mb-1">
            {project.title}
          </h3>
          {project.client?.name ? (
            <p className="text-[#888888] text-sm font-sans">{project.client.name}</p>
          ) : null}
        </div>
      </div>
    </Link>
  )
}

export default React.memo(ProjectCardInner)
