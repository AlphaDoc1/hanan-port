import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownToLine, Circle, User2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useSiteSettings } from '@/hooks/useSiteSettings'
import {
  aboutBio,
  achievements,
  certifications,
  education,
  experiences,
  languages,
  skills,
} from '@/lib/siteContent'

gsap.registerPlugin(ScrollTrigger)

function HeadshotImage({ src }: { src: string }) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-3 text-[#888888]">
        <User2 className="h-24 w-24 opacity-25" />
        <p className="text-xs uppercase tracking-[0.2em] opacity-40">Portrait</p>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt="Peerzada Abdul Hanan portrait"
      loading="lazy"
      className="h-full w-full object-cover"
      onError={() => setErrored(true)}
    />
  )
}

export default function About() {
  const { assets, profile } = useSiteSettings()
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'About — Peerzada Abdul Hanan'
  }, [])

  // GSAP ScrollTrigger line scrub animation
  useEffect(() => {
    if (!timelineRef.current || !lineRef.current) return

    const trigger = ScrollTrigger.create({
      trigger: timelineRef.current,
      start: 'top 70%',
      end: 'bottom 80%',
      scrub: true,
      onUpdate: (self) => {
        if (lineRef.current) {
          lineRef.current.style.height = `${self.progress * 100}%`
        }
      },
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
      {/* ── BIO + HEADSHOT ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">About</p>
          <h1 className="mt-4 font-display text-5xl font-bold text-[#F5F5F5] md:text-7xl">{profile.name}</h1>
          <p className="mt-5 font-sans text-lg text-[#888888]">{profile.tagline}</p>
          <div className="mt-8 space-y-5 font-sans text-[#888888]">
            {aboutBio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="rotate-1 overflow-hidden rounded-[2rem] border border-[#2A2A2A] bg-[#1A1A1A]">
          <HeadshotImage src={assets.headshot} />
        </div>
      </motion.section>

      {/* ── ACHIEVEMENTS ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mt-20"
      >
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Key Achievements</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement}
              className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#F5A623]/30"
            >
              <Circle className="mt-1 h-4 w-4 shrink-0 fill-[#F5A623] text-[#F5A623]" />
              <p className="font-sans text-[#F5F5F5]">{achievement}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── EXPERIENCE + SKILLS ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]"
      >
        {/* Experience timeline with GSAP ScrollTrigger Scrub Line */}
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Experience</p>
          <div ref={timelineRef} className="relative mt-8 border-l border-[#2A2A2A] pl-8">
            {/* GSAP Scrubbed Amber Line */}
            <div
              ref={lineRef}
              className="absolute -left-[1px] top-0 w-[2px] bg-[#F5A623] shadow-[0_0_10px_#F5A623]"
              style={{ height: '0%' }}
            />

            {experiences.map((experience, idx) => (
              <motion.div
                key={`${experience.role}-${experience.company}`}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pb-10"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: idx * 0.15 + 0.2 }}
                  className="absolute -left-[2.15rem] top-1 h-4 w-4 rounded-full bg-[#F5A623] shadow-[0_0_10px_#F5A623]"
                />
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623]">
                  {experience.period}
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">{experience.role}</h3>
                <p className="mt-2 font-sans text-[#888888]">{experience.company}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating Skill Cards & Details */}
        <div className="space-y-10">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Skills &amp; Tools</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {skills.map((skill, idx) => (
                <motion.div
                  key={skill}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    repeat: Number.POSITIVE_INFINITY,
                    duration: 3 + (idx % 3),
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                  whileHover={{ scale: 1.03, borderColor: 'rgba(245,166,35,0.5)', boxShadow: '0 5px 15px rgba(245,166,35,0.15)' }}
                  className="rounded-2xl border border-white/10 bg-[#111111] px-4 py-3.5 font-sans text-sm font-medium text-[#F5F5F5] transition-colors"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Education</p>
            <div className="mt-6 space-y-4">
              {education.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-[#111111] p-5 font-sans text-[#F5F5F5]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Certifications</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {certifications.map((certification) => (
                <span
                  key={certification}
                  className="rounded-full border border-white/10 px-4 py-2 font-sans text-sm text-[#888888]"
                >
                  {certification}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Languages</p>
            <p className="mt-4 font-sans text-[#888888]">{languages.join(' · ')}</p>
          </div>

          <a
            href="/peerzada-abdul-hanan-cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-black transition-transform duration-300 hover:scale-105 hover:opacity-90"
          >
            <ArrowDownToLine className="h-4 w-4" />
            Download CV
          </a>
        </div>
      </motion.section>
    </div>
  )
}
