import { Linkedin, Mail } from 'lucide-react'

import { profile } from '@/lib/siteContent'

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--surface)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-[color:var(--muted)] md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-display text-2xl text-[color:var(--text)]">{profile.name}</p>
          <p className="mt-2">{profile.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-[color:var(--accent)]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition hover:text-[color:var(--accent)]">
            <Mail className="h-4 w-4" />
            Email
          </a>
          <span>Copyright {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}
