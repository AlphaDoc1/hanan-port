import { motion } from 'framer-motion'
import { ArrowDownToLine, Circle, User2 } from 'lucide-react'
import { useEffect, useState } from 'react'

import {
  aboutBio,
  achievements,
  certifications,
  education,
  experiences,
  languages,
  profile,
  siteAssets,
  skills,
} from '@/lib/siteContent'

// FIX 3 — headshot with error fallback
function HeadshotImage() {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-3 text-[color:var(--muted)]">
        <User2 className="h-24 w-24 opacity-25" />
        <p className="text-xs uppercase tracking-[0.2em] opacity-40">Portrait</p>
      </div>
    )
  }

  return (
    <img
      src={siteAssets.headshot}
      alt="Peerzada Abdul Hanan portrait"
      loading="lazy"
      className="h-full w-full object-cover"
      onError={() => setErrored(true)}
    />
  )
}

export default function About() {
  // FIX 17 — page title
  useEffect(() => {
    document.title = 'About — Peerzada Abdul Hanan'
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
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">About</p>
          <h1 className="mt-4 font-display text-5xl text-[color:var(--text)] md:text-7xl">{profile.name}</h1>
          <p className="mt-5 text-lg text-[color:var(--muted)]">{profile.tagline}</p>
          <div className="mt-8 space-y-5 text-[color:var(--muted)]">
            {aboutBio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* FIX 3 — headshot container with error fallback */}
        <div className="rotate-1 overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)]">
          <HeadshotImage />
        </div>
      </motion.section>

      {/* ── ACHIEVEMENTS ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mt-20"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Key Achievements</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement}
              className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-[color:var(--surface)] p-5"
            >
              <Circle className="mt-1 h-4 w-4 shrink-0 fill-[color:var(--accent)] text-[color:var(--accent)]" />
              <p className="text-[color:var(--text)]">{achievement}</p>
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
        {/* Experience timeline */}
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Experience</p>
          <div className="mt-8 border-l border-[color:var(--border)] pl-8">
            {experiences.map((experience) => (
              <div key={`${experience.role}-${experience.company}`} className="relative pb-10">
                <span className="absolute -left-[2.15rem] top-1 h-4 w-4 rounded-full bg-[color:var(--accent)]" />
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--accent)]">
                  {experience.period}
                </p>
                <h3 className="mt-3 font-display text-3xl text-[color:var(--text)]">{experience.role}</h3>
                <p className="mt-2 text-[color:var(--muted)]">{experience.company}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills / Education / Certs / Languages / CV */}
        <div className="space-y-10">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Skills &amp; Tools</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border border-white/10 bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--text)]"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Education</p>
            <div className="mt-6 space-y-4">
              {education.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-[color:var(--surface)] p-5 text-[color:var(--text)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Certifications</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {certifications.map((certification) => (
                <span
                  key={certification}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-[color:var(--muted)]"
                >
                  {certification}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Languages</p>
            <p className="mt-4 text-[color:var(--muted)]">{languages.join(' · ')}</p>
          </div>

          {/* FIX 16 — CV href updated to .pdf; comment added for replacement */}
          {/* Replace /peerzada-abdul-hanan-cv.pdf in /public when PDF file is ready */}
          <a
            href="/peerzada-abdul-hanan-cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-black transition hover:opacity-90"
          >
            <ArrowDownToLine className="h-4 w-4" />
            Download CV
          </a>
        </div>
      </motion.section>
    </div>
  )
}
