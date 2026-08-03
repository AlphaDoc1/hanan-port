import { motion } from 'framer-motion'
import { CheckCircle2, Linkedin, Mail, MapPin } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { profile } from '@/lib/siteContent'
import { supabase } from '@/lib/supabase'
import { useUiStore } from '@/store/useUiStore'

const MESSAGE_MAX = 2000

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  // FIX 20 — success card state
  const [submitted, setSubmitted] = useState(false)
  const showToast = useUiStore((state) => state.showToast)

  // FIX 17 — page title
  useEffect(() => {
    document.title = 'Contact — Peerzada Abdul Hanan'
  }, [])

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
    // FIX 20 — show persistent success card instead of just resetting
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
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Contact</p>
        <h1 className="mt-4 font-display text-5xl text-[color:var(--text)] md:text-6xl">
          Let&apos;s build the next standout story
        </h1>
        <p className="mt-5 max-w-lg text-[color:var(--muted)]">
          Reach out for content strategy, campaign direction, video-first social execution, or brand
          storytelling partnerships.
        </p>

        <div className="mt-10 space-y-5">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 text-[color:var(--text)] transition hover:text-[color:var(--accent)]"
          >
            <Mail className="h-5 w-5 text-[color:var(--accent)]" />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-[color:var(--text)] transition hover:text-[color:var(--accent)]"
          >
            <Linkedin className="h-5 w-5 text-[color:var(--accent)]" />
            LinkedIn
          </a>
          <div className="flex items-center gap-3 text-[color:var(--muted)]">
            <MapPin className="h-5 w-5 text-[color:var(--accent)]" />
            {profile.location}
          </div>
        </div>
      </motion.section>

      {/* ── RIGHT — Form or success card ── */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-8"
      >
        {/* FIX 20 — success card replaces form after submission */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <CheckCircle2 className="h-16 w-16 text-[color:var(--accent)]" />
            <h2 className="mt-6 font-display text-4xl text-[color:var(--text)]">Message Sent!</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              Hanan will get back to you soon. Thank you for reaching out.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="mt-8 rounded-full border border-[color:var(--accent)] px-6 py-3 text-sm uppercase tracking-[0.28em] text-[color:var(--accent)] transition hover:bg-[color:var(--accent)] hover:text-black"
            >
              Send Another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                Name
              </label>
              <input
                id="contact-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                placeholder="Your full name"
                className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] placeholder:text-[color:var(--muted)]/50"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] placeholder:text-[color:var(--muted)]/50"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                Message
              </label>
              {/* FIX 14 — placeholder, maxLength, character counter */}
              <textarea
                id="contact-message"
                value={message}
                onChange={(event) => setMessage(event.target.value.slice(0, MESSAGE_MAX))}
                required
                rows={7}
                maxLength={MESSAGE_MAX}
                placeholder="Tell me about your project, campaign, or collaboration idea..."
                className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] placeholder:text-[color:var(--muted)]/50"
              />
              <p className="mt-1.5 text-right text-xs text-[color:var(--muted)]">
                {message.length} / {MESSAGE_MAX}
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[color:var(--accent)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-black transition hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </motion.section>
    </div>
  )
}
