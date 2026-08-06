import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { isCoarsePointer } from '@/lib/utils'
import type { Project } from '@/types'

interface FeaturedCardProps {
  project: Project
  index: number
}

export default function FeaturedCard({ project, index }: FeaturedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  const isSupabaseImage = (url: string | null | undefined): boolean => {
    if (!url || url.trim() === '') return false
    return url.includes('supabase.co/storage/v1/object/public')
  }

  const hasCoverImage = isSupabaseImage(project.cover_image_url) && !imgError

  // Motion values for tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs for tilt angles
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { damping: 20, stiffness: 200 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { damping: 20, stiffness: 200 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarsePointer() || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    // Normalize from -0.5 to 0.5
    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)

    // Glare percentage
    setGlarePos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
    })
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <Link to={`/work/${project.slug}`} style={{ cursor: 'none', display: 'block' }}>
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isCoarsePointer() ? 0 : rotateX,
          rotateY: isCoarsePointer() ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative overflow-hidden rounded-[2rem] border border-[rgba(245,166,35,0.15)] bg-[#1A1A1A] transition-colors duration-300 hover:border-[rgba(245,166,35,0.4)] hover:shadow-[0_10px_30px_rgba(245,166,35,0.1)]"
      >
        {/* Glare Radial Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle 350px at ${glarePos.x}% ${glarePos.y}%, rgba(245,166,35,0.15), transparent 60%)`,
          }}
        />

        <div className="grid gap-0 md:grid-cols-[1.3fr_1fr]">
          {/* Left: Project Cover Image (60%) */}
          <div className="relative min-h-[320px] overflow-hidden">
            {hasCoverImage ? (
              <img
                src={project.cover_image_url!}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className="h-full w-full min-h-[320px]"
                style={{
                  background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 30%, #231908 60%, #0A0A0A 100%)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '30%',
                    left: '20%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#1A1A1A]/80" />
          </div>

          {/* Right: Content Panel (40%) */}
          <div className="flex flex-col justify-between p-8 md:p-10" style={{ transform: 'translateZ(20px)' }}>
            <div>
              <span className="inline-flex rounded-full bg-[#F5A623] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-black">
                {project.category}
              </span>
              <h3 className="mt-6 font-display text-3xl font-bold text-[#F5F5F5] md:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 font-sans text-sm font-medium uppercase tracking-[0.2em] text-[#888888]">
                {project.client?.name ?? 'Independent'}
              </p>
              <p className="mt-4 line-clamp-2 text-sm text-[#888888]">
                {project.short_description}
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623] transition-transform duration-300 group-hover:translate-x-1">
              View Case Study
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
