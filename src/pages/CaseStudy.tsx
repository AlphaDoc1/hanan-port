import { motion } from 'framer-motion'
import Masonry from 'react-masonry-css'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Lightbox from '@/components/Lightbox'
import { useProject } from '@/hooks/useProject'
import { siteAssets } from '@/lib/siteContent'
import { formatCategory, isExternalVideo, splitParagraphs, withImageTransform } from '@/lib/utils'

const breakpointColumnsObj = {
  default: 2,
  768: 1,
}

export default function CaseStudy() {
  const { slug } = useParams()
  const { project, previousProject, nextProject, loading } = useProject(slug)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const imageMedia = useMemo(
    () => (project?.project_media ?? []).filter((item) => item.media_type === 'image'),
    [project?.project_media],
  )

  // FIX 17 + FIX 22 — update document.title based on project load result
  useEffect(() => {
    if (loading) return
    if (project) {
      document.title = `${project.title} — Peerzada Abdul Hanan`
    } else {
      // FIX 22 — 404 title
      document.title = 'Project Not Found — Peerzada Abdul Hanan'
    }
  }, [project, loading])

  if (loading) {
    return <div className="min-h-screen bg-[color:var(--bg)]" />
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-32 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--accent)]">Not Found</p>
        <h1 className="mt-4 font-display text-5xl text-[color:var(--text)]">Project unavailable</h1>
        <Link
          to="/work"
          className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Work
        </Link>
      </div>
    )
  }

  // FIX 9 — only show gallery when media exists
  const hasMedia = (project.project_media ?? []).length > 0

  return (
    <div className="pb-24">
      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <img
          src={project.cover_image_url ? withImageTransform(project.cover_image_url) : siteAssets.caseStudyFallback}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.15),rgba(10,10,10,0.82)_60%,rgba(10,10,10,0.98))]" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-6 pb-16 pt-32 md:px-10">
          <div>
            <div className="mb-6 h-1 w-24 bg-[color:var(--accent)]" />
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">
              {formatCategory(project.category)}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-5xl text-[color:var(--text)] md:text-7xl">
              {project.title}
            </h1>
            <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[color:var(--muted)]">
              {project.client?.name ?? 'Independent Project'}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-14 md:px-10">
        {/* ── PROJECT META ── */}
        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <div className="grid gap-6 rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-8 lg:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Client</p>
              <p className="mt-3 text-lg text-[color:var(--text)]">{project.client?.name ?? 'Independent'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Category</p>
              <p className="mt-3 text-lg text-[color:var(--text)]">{formatCategory(project.category)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Tools Used</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(project.tools_used ?? []).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-[color:var(--accent)]/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.results ? (
            <div className="mt-8 rounded-[2rem] border border-[color:var(--accent)]/40 bg-[color:var(--accent)]/10 p-6 text-[color:var(--text)]">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--accent)]">Results</p>
              <p className="mt-3 text-lg">1. {project.results}</p>
            </div>
          ) : null}
        </motion.section>

        {/* ── OVERVIEW ── */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Overview</p>
            <h2 className="mt-4 font-display text-4xl text-[color:var(--text)]">How the campaign was shaped</h2>
          </div>
          <div className="space-y-5 text-[color:var(--muted)]">
            {splitParagraphs(project.full_description).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.section>

        {/* FIX 9 — only render gallery section when media exists */}
        {hasMedia && (
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="mt-16"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Gallery</p>
            <div className="mt-8">
              <Masonry
                breakpointCols={breakpointColumnsObj}
                className="masonry-grid"
                columnClassName="masonry-column"
              >
                {(project.project_media ?? []).map((item) => {
                  if (item.media_type === 'video') {
                    return (
                      <div
                        key={item.id}
                        className="mb-6 overflow-hidden rounded-[2rem] border border-white/10 bg-[color:var(--card)]"
                      >
                        {isExternalVideo(item.public_url) ? (
                          <iframe
                            src={item.public_url}
                            title={item.caption ?? project.title}
                            className="aspect-video w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video controls className="w-full" preload="metadata">
                            <source src={item.public_url} />
                          </video>
                        )}
                      </div>
                    )
                  }

                  const imageIndex = imageMedia.findIndex((image) => image.id === item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(imageIndex)}
                      className="mb-6 block w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[color:var(--card)]"
                    >
                      <img
                        src={withImageTransform(item.public_url)}
                        alt={item.caption ?? project.title}
                        loading="lazy"
                        className="w-full object-cover transition duration-500 hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </button>
                  )
                })}
              </Masonry>
            </div>
          </motion.section>
        )}

        {/* ── PREV / NEXT ── */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-4 border-t border-[color:var(--border)] pt-10 md:grid-cols-2"
        >
          <div>
            {previousProject ? (
              <Link
                to={`/work/${previousProject.slug}`}
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Project
              </Link>
            ) : null}
          </div>
          <div className="text-left md:text-right">
            {nextProject ? (
              <Link
                to={`/work/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)]"
              >
                Next Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </motion.section>
      </div>

      <Lightbox
        media={imageMedia}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  )
}
