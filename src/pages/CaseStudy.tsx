import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Lightbox from '@/components/Lightbox'
import { useProject } from '@/hooks/useProject'
import { formatCategory, isExternalVideo } from '@/lib/utils'
import type { ProjectMedia } from '@/types'

// ─── Image guard: only Supabase-hosted images ever display ───────────────────
const isValidImage = (url: string | null | undefined): boolean => {
  if (!url || url.trim() === '') return false
  return url.includes('supabase.co/storage')
}

// ─── Amber geometric SVG placeholder ─────────────────────────────────────────
function AmberGeometric({ size = 300, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      style={
        animate
          ? {
              animation: 'amberpulse 3s ease-in-out infinite',
            }
          : undefined
      }
    >
      <polygon
        points="100,10 190,55 190,145 100,190 10,145 10,55"
        fill="none"
        stroke="#F5A623"
        strokeWidth="0.5"
      />
      <polygon
        points="100,30 170,65 170,135 100,170 30,135 30,65"
        fill="none"
        stroke="#F5A623"
        strokeWidth="0.5"
      />
      <line x1="100" y1="10" x2="100" y2="190" stroke="#F5A623" strokeWidth="0.3" />
      <line x1="10" y1="55" x2="190" y2="145" stroke="#F5A623" strokeWidth="0.3" />
      <line x1="190" y1="55" x2="10" y2="145" stroke="#F5A623" strokeWidth="0.3" />
    </svg>
  )
}

// ─── Gallery item component ───────────────────────────────────────────────────
function GalleryItem({
  media,
  index,
  onOpen,
}: {
  media: ProjectMedia
  index: number
  onOpen: (i: number) => void
}) {
  const [err, setErr] = useState(false)

  if (media.media_type === 'video') {
    return (
      <div
        className="relative overflow-hidden rounded-2xl aspect-video bg-[#111111] cursor-none"
        style={{ cursor: 'none' }}
      >
        {isExternalVideo(media.public_url) ? (
          <iframe
            src={media.public_url}
            title={media.caption ?? ''}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video src={media.public_url} controls className="w-full h-full object-cover" />
        )}
      </div>
    )
  }

  if (err || !isValidImage(media.public_url)) {
    return (
      <div className="relative overflow-hidden rounded-2xl aspect-video bg-[#111111] flex flex-col items-center justify-center gap-3">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2A2A2A" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <p className="text-[#3A3A3A] text-xs uppercase tracking-widest">Media unavailable</p>
      </div>
    )
  }

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl aspect-video cursor-none group"
      style={{ cursor: 'none' }}
      onClick={() => onOpen(index)}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
    >
      <img
        src={media.public_url}
        alt={media.caption || ''}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
        onError={() => setErr(true)}
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 rounded-full border border-white/50 flex items-center justify-center">
          <span className="text-white text-xl leading-none">+</span>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function CaseStudy() {
  const { slug } = useParams()
  const { project, previousProject, nextProject, loading } = useProject(slug)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [heroImgError, setHeroImgError] = useState(false)

  const imageMedia = useMemo(
    () => (project?.project_media ?? []).filter((m) => m.media_type === 'image'),
    [project?.project_media],
  )

  useEffect(() => {
    if (loading) return
    document.title = project
      ? `${project.title} — Peerzada Abdul Hanan`
      : 'Project Not Found — Peerzada Abdul Hanan'
  }, [project, loading])

  // ── Loading state ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-[#F5A623] animate-pulse" />
      </div>
    )
  }

  // ── Not found state ───────────────────────────────────────────────────────
  if (!project) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-center px-6">
        <div className="w-8 h-px bg-[#F5A623] mb-8" />
        <p
          className="font-display font-bold text-white/10 mb-4"
          style={{ fontSize: 'clamp(80px,12vw,120px)', lineHeight: 1 }}
        >
          404
        </p>
        <p className="text-[#888888] text-base mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
          Project not found
        </p>
        <Link
          to="/work"
          style={{ cursor: 'none' }}
          className="text-[#F5A623] text-xs uppercase tracking-widest hover:underline"
        >
          ← Back to Work
        </Link>
      </div>
    )
  }

  const hasMedia = (project.project_media ?? []).length > 0
  const showHeroImage = isValidImage(project.cover_image_url) && !heroImgError

  return (
    <div className="bg-[#0A0A0A] text-[#F5F5F5]">

      {/* ══════════════════════════════════════════════
          SECTION 1 — HERO: Two-column split
      ══════════════════════════════════════════════ */}
      <section className="flex flex-col md:flex-row w-full min-h-screen">

        {/* LEFT PANEL — 55% content */}
        <motion.div
          className="relative flex flex-col w-full md:w-[55%] min-h-[60vh] md:min-h-screen bg-[#0A0A0A]"
          style={{ paddingLeft: 'clamp(24px, 5vw, 80px)', paddingRight: 'clamp(24px, 4vw, 60px)' }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Back to Work — top */}
          <div className="pt-28 pb-0">
            <Link
              to="/work"
              style={{ cursor: 'none', fontFamily: 'Inter, sans-serif' }}
              className="text-[#555555] hover:text-[#F5A623] transition-colors duration-300 text-[11px] uppercase tracking-widest"
            >
              ← Back to Work
            </Link>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Main content */}
          <div className="pb-16">
            {/* Amber line */}
            <div className="w-12 h-px bg-[#F5A623] mb-5" />

            {/* Category badge */}
            <span
              className="inline-block px-3 py-1 rounded-full text-black text-xs font-bold uppercase tracking-widest mb-5"
              style={{ backgroundColor: '#F5A623' }}
            >
              {formatCategory(project.category)}
            </span>

            {/* Title */}
            <h1
              className="font-display font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(36px, 5vw, 64px)', maxWidth: '520px' }}
            >
              {project.title}
            </h1>

            {/* Client */}
            <p
              className="text-[#888888] uppercase tracking-[0.3em] mt-4 mb-10"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}
            >
              {project.client?.name ?? 'Independent'}
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-3">
              {project.results && (
                <span
                  className="px-4 py-2 rounded-full text-black text-xs font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: '#F5A623' }}
                >
                  {project.results}
                </span>
              )}
              <span
                className="px-4 py-2 rounded-full text-[#888888] text-xs uppercase tracking-wider border"
                style={{ borderColor: '#2A2A2A' }}
              >
                {formatCategory(project.category)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PANEL — 45% image */}
        <motion.div
          className="relative w-full md:w-[45%] min-h-[40vh] md:min-h-screen overflow-hidden"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {showHeroImage ? (
            <>
              <img
                src={project.cover_image_url!}
                alt={project.title}
                className="w-full h-full object-cover"
                onError={() => setHeroImgError(true)}
              />
              {/* Left-edge gradient blending into left panel */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to right, #0A0A0A 0%, transparent 30%)' }}
              />
            </>
          ) : (
            /* Dark cinematic placeholder — no external images */
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #0F0E0A 0%, #1A1408 50%, #0F0E0A 100%)',
              }}
            >
              {/* Amber orb glow */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: '15%',
                  left: '10%',
                  width: '60%',
                  height: '60%',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 70%)',
                }}
              />
              <AmberGeometric size={300} animate />
            </div>
          )}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════
          SECTION 2 — METADATA BAR
      ══════════════════════════════════════════════ */}
      <motion.section
        className="w-full"
        style={{ backgroundColor: '#0D0D0D', borderTop: '1px solid #1E1E1E', borderBottom: '1px solid #1E1E1E' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ padding: 'clamp(32px, 3vw, 40px) clamp(24px, 5vw, 80px)' }}
        >
          {/* Client */}
          <div className="flex flex-col gap-2">
            <span
              className="uppercase text-[#555555]"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.25em' }}
            >
              Client
            </span>
            <span
              className="text-[#F5F5F5] font-semibold"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px' }}
            >
              {project.client?.name ?? 'Independent'}
            </span>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <span
              className="uppercase text-[#555555]"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.25em' }}
            >
              Category
            </span>
            <span
              className="text-[#F5F5F5] font-semibold capitalize"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px' }}
            >
              {formatCategory(project.category)}
            </span>
          </div>

          {/* Tools */}
          <div className="flex flex-col gap-2">
            <span
              className="uppercase text-[#555555]"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.25em' }}
            >
              Tools Used
            </span>
            <div className="flex flex-wrap gap-2">
              {(project.tools_used ?? []).map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    border: '1px solid rgba(245,166,35,0.4)',
                    color: '#F5A623',
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════════════
          SECTION 3 — RESULTS
      ══════════════════════════════════════════════ */}
      {project.results && (
        <motion.section
          className="max-w-7xl mx-auto py-16 md:py-20"
          style={{ padding: 'clamp(48px,5vw,80px) clamp(24px,5vw,80px)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="relative overflow-hidden flex items-center gap-8"
            style={{
              background: 'linear-gradient(135deg, rgba(245,166,35,0.06) 0%, rgba(245,166,35,0.02) 100%)',
              border: '1px solid rgba(245,166,35,0.2)',
              borderRadius: '24px',
              padding: 'clamp(32px,4vw,48px) clamp(32px,5vw,64px)',
            }}
          >
            {/* Ambient glow */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                top: '-12rem',
                left: '-12rem',
                width: '24rem',
                height: '24rem',
                background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />

            {/* Icon */}
            <div className="relative text-5xl flex-shrink-0">📈</div>

            {/* Text */}
            <div className="relative">
              <p
                className="uppercase mb-3 font-semibold text-[#F5A623]"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.3em' }}
              >
                Results Achieved
              </p>
              <p
                className="font-display font-bold text-white"
                style={{ fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.2 }}
              >
                {project.results}
              </p>
            </div>
          </div>
        </motion.section>
      )}

      {/* ══════════════════════════════════════════════
          SECTION 4 — ABOUT THIS PROJECT
      ══════════════════════════════════════════════ */}
      <section
        className="max-w-7xl mx-auto py-16 md:py-20"
        style={{ padding: 'clamp(48px,5vw,80px) clamp(24px,5vw,80px)' }}
      >
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">

          {/* Left sticky heading — 40% */}
          <motion.div
            className="md:w-[40%] flex-shrink-0"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="md:sticky md:top-32">
              <div className="w-8 h-px bg-[#F5A623] mb-4" />
              <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(32px, 4vw, 42px)', lineHeight: 1.1 }}>
                About This
              </h2>
              <h2
                className="font-display font-bold italic"
                style={{ fontSize: 'clamp(32px, 4vw, 42px)', lineHeight: 1.1, color: '#F5A623' }}
              >
                Project
              </h2>
              <div className="w-px h-16 mt-6" style={{ backgroundColor: 'rgba(245,166,35,0.3)' }} />
            </div>
          </motion.div>

          {/* Right paragraphs — 60% */}
          <div className="md:w-[60%]">
            {project.full_description
              ?.split('\n')
              .filter((p) => p.trim())
              .map((para, i) => (
                <motion.p
                  key={i}
                  className="mb-6 text-[#999999]"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '17px',
                    lineHeight: 1.9,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  {para}
                </motion.p>
              ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SECTION 5 — GALLERY
      ══════════════════════════════════════════════ */}
      {hasMedia && (
        <section className="w-full py-20" style={{ backgroundColor: '#080808' }}>
          {/* Header */}
          <div
            className="max-w-7xl mx-auto mb-12"
            style={{ padding: '0 clamp(24px,5vw,80px)' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-8 h-px bg-[#F5A623] mb-4" />
              <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(32px, 4vw, 42px)' }}>
                Gallery
              </h2>
            </motion.div>
          </div>

          {/* Grid */}
          <div
            className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            style={{ padding: '0 clamp(24px,5vw,80px)' }}
          >
            {(project.project_media ?? []).map((media, i) => {
              const imgIndex = imageMedia.findIndex((m) => m.id === media.id)
              return (
                <motion.div
                  key={media.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <GalleryItem
                    media={media}
                    index={imgIndex >= 0 ? imgIndex : 0}
                    onOpen={(idx) => media.media_type === 'image' && setActiveIndex(idx)}
                  />
                </motion.div>
              )
            })}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════
          SECTION 6 — PREV / NEXT NAVIGATION
      ══════════════════════════════════════════════ */}
      <section style={{ borderTop: '1px solid #1E1E1E' }}>
        <div
          className="max-w-7xl mx-auto flex justify-between items-center"
          style={{ padding: 'clamp(48px,5vw,64px) clamp(24px,5vw,80px)' }}
        >
          {/* Previous */}
          {previousProject ? (
            <Link
              to={`/work/${previousProject.slug}`}
              style={{ cursor: 'none' }}
              className="group cursor-none"
            >
              <span
                className="block mb-2 text-[#555555] uppercase tracking-widest"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}
              >
                ← Previous Project
              </span>
              <span
                className="block font-display font-bold text-white group-hover:text-[#F5A623] transition-colors duration-300"
                style={{ fontSize: 'clamp(18px,2.5vw,24px)' }}
              >
                {previousProject.title}
              </span>
              {previousProject.client?.name && (
                <span
                  className="block mt-1 text-[#555555]"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}
                >
                  {previousProject.client.name}
                </span>
              )}
            </Link>
          ) : (
            <div />
          )}

          {/* Next */}
          {nextProject ? (
            <Link
              to={`/work/${nextProject.slug}`}
              style={{ cursor: 'none' }}
              className="group cursor-none text-right ml-auto"
            >
              <span
                className="block mb-2 text-[#555555] uppercase tracking-widest"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}
              >
                Next Project →
              </span>
              <span
                className="block font-display font-bold text-white group-hover:text-[#F5A623] transition-colors duration-300"
                style={{ fontSize: 'clamp(18px,2.5vw,24px)' }}
              >
                {nextProject.title}
              </span>
              {nextProject.client?.name && (
                <span
                  className="block mt-1 text-[#555555]"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}
                >
                  {nextProject.client.name}
                </span>
              )}
            </Link>
          ) : null}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        media={imageMedia}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  )
}
