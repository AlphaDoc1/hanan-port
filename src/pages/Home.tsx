import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, User2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import ClientsMarquee from '@/components/ClientsMarquee'
import StatsBar from '@/components/StatsBar'
import { useProjects } from '@/hooks/useProjects'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { aboutBio, brandNames } from '@/lib/siteContent'
import { isCoarsePointer } from '@/lib/utils'

// FIX 3 — Headshot with error fallback
function HeadshotImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 text-[color:var(--muted)]">
        <User2 className="h-20 w-20 opacity-30" />
        <p className="text-xs uppercase tracking-[0.2em] opacity-50">Portrait</p>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setErrored(true)}
    />
  )
}

export default function Home() {
  const { projects, loading } = useProjects({ featuredOnly: true, limit: 4 })
  const { assets, profile } = useSiteSettings()
  const { scrollY } = useScroll()
  const backgroundY = useTransform(scrollY, [0, 600], [0, isCoarsePointer() ? 0 : 180])

  // FIX 17 — page title
  useEffect(() => {
    document.title = 'Peerzada Abdul Hanan — Digital Marketing & Content'
  }, [])

  return (
    <div className="bg-[color:var(--bg)]">
      {/* ── HERO ─────────────────────────────────────────── */}
      {/* FIX 3 — section bg-[--surface] so a black void never shows */}
      <section
        className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 md:px-10"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
          {/* FIX 3 — inner div has a fallback bg so hero is never pure black if image fails */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${assets.hero})`,
              backgroundColor: 'var(--surface)',
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.15),rgba(10,10,10,0.88)_65%,rgba(10,10,10,1))]" />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
          <p className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">
            Digital Marketer &amp; Content Creator
          </p>
          <h1 className="max-w-5xl font-display text-5xl leading-none text-[color:var(--text)] md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-[color:var(--muted)] md:text-xl">
            {profile.tagline}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/work"
              data-cursor="interactive"
              className="rounded-full bg-[color:var(--accent)] px-8 py-4 text-sm uppercase tracking-[0.28em] text-black transition hover:opacity-90"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              data-cursor="interactive"
              className="rounded-full border border-[color:var(--accent)] px-8 py-4 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)] transition hover:bg-[color:var(--accent)] hover:text-black"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[color:var(--text)]"
        >
          <ArrowDown className="h-6 w-6" />
        </motion.div>
      </section>

      {/* ── STATS BAR ──────────────────────────────────── */}
      <StatsBar />

      {/* ── FEATURED WORK ──────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 py-24 md:px-10"
      >
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Selected Work</p>
            <h2 className="mt-4 font-display text-4xl text-[color:var(--text)] md:text-5xl">
              Featured campaigns built to move people
            </h2>
          </div>
          <Link
            to="/work"
            className="hidden items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)] md:inline-flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* FIX 11 — loading skeleton for featured work */}
        {loading ? (
          <div className="space-y-8">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="min-h-[65vh] animate-pulse rounded-[2rem] bg-[color:var(--card)]"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {projects.map((project, index) => (
              <article
                key={project.id}
                // FIX 5 — overflow-clip instead of overflow-hidden; fixes sticky on Safari iOS
                className="grid min-h-[65vh] gap-0 overflow-clip rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)] md:grid-cols-[1.25fr_1fr]"
                style={{ position: 'sticky', top: `${80 + index * 20}px` }}
              >
                <div className="relative min-h-[280px]">
                  <img
                    src={project.cover_image_url ?? assets.caseStudyFallback}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    // FIX 3 — hide broken image; container bg-[--card] shows instead
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="flex flex-col justify-between p-8 md:p-10">
                  <div>
                    <span className="inline-flex rounded-full bg-[color:var(--accent)] px-4 py-2 text-xs uppercase tracking-[0.32em] text-black">
                      {project.category}
                    </span>
                    <h3 className="mt-6 font-display text-4xl text-[color:var(--text)]">{project.title}</h3>
                    <p className="mt-4 text-sm uppercase tracking-[0.22em] text-[color:var(--muted)]">
                      {project.client?.name ?? 'Independent'}
                    </p>
                    <p className="mt-6 max-w-md text-[color:var(--muted)]">{project.short_description}</p>
                  </div>
                  <Link
                    to={`/work/${project.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)]"
                  >
                    View Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </motion.section>

      {/* ── ABOUT SNIPPET ──────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-10"
      >
        {/* FIX 3 — headshot container with fallback */}
        <div className="overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)]">
          <HeadshotImage src={assets.headshot} alt="Peerzada Abdul Hanan portrait" className="h-full w-full object-cover" />
        </div>
        <div className="self-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">About</p>
          <h2 className="mt-4 font-display text-4xl text-[color:var(--text)] md:text-5xl">
            Strategy, storytelling, and content systems that hold attention
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-[color:var(--muted)]">{aboutBio[0]}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl text-[color:var(--accent)]">1.5M+</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[color:var(--muted)]">Total Views</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl text-[color:var(--accent)]">150+</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[color:var(--muted)]">Videos Produced</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl text-[color:var(--accent)]">7000+</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[color:var(--muted)]">Followers Grown</p>
            </div>
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)]"
          >
            Read More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.section>

      {/* ── CLIENTS ──────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-6 py-24 md:px-10"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Brands I&apos;ve Worked With</p>
        <h2 className="mt-4 font-display text-4xl text-[color:var(--text)] md:text-5xl">
          Trusted by education, enterprise, and growth-focused teams
        </h2>
        {/* FIX 18 — overflow-hidden prevents horizontal scrollbar during marquee loop */}
        <div className="mt-10 overflow-hidden">
          <ClientsMarquee />
        </div>
        <p className="mt-5 text-sm text-[color:var(--muted)]">{brandNames.join(' · ')}</p>
      </motion.section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="border-y border-[color:var(--border)] bg-[color:var(--surface)]"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Contact</p>
            <h2 className="mt-4 font-display text-4xl text-[color:var(--accent)] md:text-5xl">
              Let&apos;s Create Something Remarkable
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent)] px-7 py-4 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)] transition hover:bg-[color:var(--accent)] hover:text-black"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
