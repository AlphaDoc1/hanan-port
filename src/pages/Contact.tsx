import { motion } from 'framer-motion'
import { CheckCircle2, Linkedin, Mail, MapPin } from 'lucide-react'
import { FormEvent, useEffect, useRef, useState } from 'react'

import { profile } from '@/lib/siteContent'
import { supabase } from '@/lib/supabase'
import { isCoarsePointer } from '@/lib/utils'
import { useUiStore } from '@/store/useUiStore'

const MESSAGE_MAX = 2000

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Spotlight mouse position tracking
  const cardRef = useRef<HTMLDivElement>(null)
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const showToast = useUiStore((state) => state.showToast)

  useEffect(() => {
    document.title = 'Contact — Peerzada Abdul Hanan'
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarsePointer() || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)

    if (supabase) {
      const { error } = await supabase.from('messages').insert({ name, email, message })
      if (error) {
        showToast('Unable to send message', error.message)
        setSubmitting(false)
        return
      }
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
    }

    showToast('Message sent!', 'Hanan will get back to you soon.')
    setSubmitted(true)
    setSubmitting(false)
  }

  const resetForm = () => {
    setName('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-32 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
      {/* ── LEFT — Contact info ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.4em] text-[#F5A623]">Contact</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-[#F5F5F5] md:text-6xl">
          Let&apos;s build the next standout story
        </h1>
        <p className="mt-5 max-w-lg font-sans text-[#888888]">
          Reach out for content strategy, campaign direction, video-first social execution, or brand
          storytelling partnerships.
        </p>

        <div className="mt-10 space-y-5">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 font-sans text-[#F5F5F5] transition-colors hover:text-[#F5A623]"
          >
            <Mail className="h-5 w-5 text-[#F5A623]" />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 font-sans text-[#F5F5F5] transition-colors hover:text-[#F5A623]"
          >
            <Linkedin className="h-5 w-5 text-[#F5A623]" />
            LinkedIn
          </a>
          <div className="flex items-center gap-3 font-sans text-[#888888]">
            <MapPin className="h-5 w-5 text-[#F5A623]" />
            {profile.location}
          </div>
        </div>
      </motion.section>

      {/* ── RIGHT — Form with Spotlight Effect ── */}
      <motion.section
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden rounded-[2rem] border border-[#2A2A2A] bg-[#111111] p-8"
      >
        {/* Spotlight Radial Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(600px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(245,166,35,0.08), transparent 80%)`,
          }}
        />

        <div className="relative z-10">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <CheckCircle2 className="h-16 w-16 text-[#F5A623]" />
              <h2 className="mt-6 font-display text-4xl font-bold text-[#F5F5F5]">Message Sent!</h2>
              <p className="mt-3 font-sans text-[#888888]">
                Hanan will get back to you soon. Thank you for reaching out.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-8 rounded-full border border-[#F5A623] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#F5A623] transition-all hover:bg-[#F5A623] hover:text-black"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#888888]">
                  Name
                </label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-4 font-sans text-[#F5F5F5] outline-none transition-all focus:border-l-4 focus:border-[#F5A623] focus:shadow-[0_0_15px_rgba(245,166,35,0.2)] placeholder:text-[#888888]/50"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#888888]">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-4 font-sans text-[#F5F5F5] outline-none transition-all focus:border-l-4 focus:border-[#F5A623] focus:shadow-[0_0_15px_rgba(245,166,35,0.2)] placeholder:text-[#888888]/50"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#888888]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value.slice(0, MESSAGE_MAX))}
                  required
                  rows={7}
                  maxLength={MESSAGE_MAX}
                  placeholder="Tell me about your project, campaign, or collaboration idea..."
                  className="w-full rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-4 font-sans text-[#F5F5F5] outline-none transition-all focus:border-l-4 focus:border-[#F5A623] focus:shadow-[0_0_15px_rgba(245,166,35,0.2)] placeholder:text-[#888888]/50"
                />
                <p className="mt-1.5 text-right font-sans text-xs text-[#888888]">
                  {message.length} / {MESSAGE_MAX}
                </p>
              </div>

              {/* Submit Button with Shimmer Hover Effect */}
              <button
                type="submit"
                disabled={submitting}
                className="group relative overflow-hidden rounded-full bg-[#F5A623] px-8 py-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-black transition-transform duration-300 hover:scale-105 disabled:opacity-60"
              >
                <span className="relative z-10">{submitting ? 'Sending...' : 'Send Message'}</span>
                {/* Shimmer sweep animation overlay */}
                <span className="absolute inset-0 z-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] -translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
              </button>
            </form>
          )}
        </div>
      </motion.section>
    </div>
  )
}
