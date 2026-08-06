import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import ClientsMarquee from '@/components/ClientsMarquee'
import FeaturedCard from '@/components/FeaturedCard'
import StatsBar from '@/components/StatsBar'
import { useProjects } from '@/hooks/useProjects'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { aboutBio } from '@/lib/siteContent'
import { isCoarsePointer } from '@/lib/utils'

const HeroScene = React.lazy(() => import('@/components/HeroScene'))

function HeadshotImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 text-[#888888]">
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

  const nameRef = useRef<HTMLHeadingElement>(null)
  const isTouch = useMemo(() => isCoarsePointer(), [])

  useEffect(() => {
    document.title = 'Peerzada Abdul Hanan — Digital Marketing & Content'
  }, [])

  // GSAP Letter Stagger Reveal for Name
  useEffect(() => {
    if (!nameRef.current) return
    const chars = nameRef.current.querySelectorAll('.hero-char')
    if (!chars.length) return

    gsap.fromTo(
      chars,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
      },
    )
  }, [profile.name])

  const nameChars = useMemo(() => {
    return profile.name.split('').map((char, i) => (
      <span key={i} className="hero-char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }, [profile.name])

  return (
    <div className="bg-[#0A0A0A]">
      {/* ── HERO SECTION ─────────────────────────────────── */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 md:px-10">
        {/* 3D Particle Scene with Mobile Fallback */}
        {!isTouch ? (
          <Suspense fallback={<div className="absolute inset-0 bg-[#0A0A0A]" />}>
            <HeroScene />
          </Suspense>
        ) : (
          <div
            className="absolute inset-0 z-0"
            style={{
              background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 50%, #0A0A0A 100%)',
            }}
          />
        )}

        {/* Dark Vignette Overlay for Readability */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0A0A0A_85%)]" />

        {/* Content Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F5A623]"
          >
            Digital Marketer &amp; Content Creator
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="my-4 h-0.5 w-16 bg-[#F5A623]"
          />

          <h1
            ref={nameRef}
            className="max-w-5xl font-display text-5xl font-bold leading-tight text-[#F5F5F5] md:text-[80px]"
          >
            {nameChars}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 max-w-2xl font-sans text-[18px] font-normal leading-relaxed text-[#cccccc]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              to="/work"
              data-cursor="interactive"
              className="rounded-full bg-[#F5A623] px-8 py-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-black transition-transform duration-300 hover:scale-105 hover:opacity-90"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              data-cursor="interactive"
              className="rounded-full border border-[#F5A623] bg-transparent px-8 py-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-black"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[#F5A623]"
        >
          <ArrowDown className="h-6 w-6 text-[#F5A623]" />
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
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">
              Selected Work
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[#F5F5F5] md:text-5xl">
              Featured campaigns built to move people
            </h2>
          </div>
          <Link
            to="/work"
            className="hidden items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623] md:inline-flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-8">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="min-h-[350px] animate-pulse rounded-[2rem] bg-[#1A1A1A]"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {projects.map((project, index) => (
              <FeaturedCard key={project.id} project={project} index={index} />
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
        <Link
          to="/about"
          style={{ cursor: 'none', display: 'block' }}
          className="overflow-hidden rounded-[2rem] border border-[#2A2A2A] bg-[#1A1A1A] transition-transform duration-300 hover:scale-[1.02]"
        >
          <HeadshotImage src={assets.headshot} alt="Peerzada Abdul Hanan portrait" className="h-full w-full object-cover" />
        </Link>

        <div className="self-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">About</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-[#F5F5F5] md:text-5xl">
            Strategy, storytelling, and content systems that hold attention
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-lg text-[#888888]">{aboutBio[0]}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl font-bold text-[#F5A623]">1.5M+</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.24em] text-[#888888]">Total Views</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl font-bold text-[#F5A623]">150+</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.24em] text-[#888888]">Videos Produced</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
              <p className="font-display text-3xl font-bold text-[#F5A623]">7000+</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.24em] text-[#888888]">Followers Grown</p>
            </div>
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623]"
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
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Brands I&apos;ve Worked With</p>
        <h2 className="mt-4 font-display text-4xl font-bold text-[#F5F5F5] md:text-5xl">
          Trusted by education, enterprise, and growth-focused teams
        </h2>
        <div className="mt-10 overflow-hidden">
          <ClientsMarquee />
        </div>
      </motion.section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="border-y border-[#2A2A2A] bg-[#111111]"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Contact</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[#F5A623] md:text-5xl">
              Let&apos;s Create Something Remarkable
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5A623] bg-transparent px-7 py-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-black"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
