import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'
import { useUiStore } from '@/store/useUiStore'

export default function Login() {
  const { signIn, isAuthenticated, isConfigured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const showToast = useUiStore((state) => state.showToast)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  // FIX 15 — show/hide password toggle
  const [showPassword, setShowPassword] = useState(false)

  // FIX 17 — page title
  useEffect(() => {
    document.title = 'Admin Login'
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)

    const { error } = await signIn(email, password)
    if (error) {
      showToast('Login failed', error.message)
      setSubmitting(false)
      return
    }

    const nextPath =
      (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ??
      '/admin/dashboard'
    navigate(nextPath, { replace: true })
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-6 py-24 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid w-full gap-10 rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        {/* ── Left info panel ── */}
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Admin Access</p>
          <h1 className="mt-4 font-display text-5xl text-[color:var(--text)]">
            Manage projects, media, and messages
          </h1>
          <p className="mt-5 text-[color:var(--muted)]">
            Sign in with your Supabase Auth email and password to access the dashboard.
          </p>
          {!isConfigured ? (
            <div className="mt-6 rounded-2xl border border-[color:var(--accent)]/30 bg-[color:var(--accent)]/10 p-4 text-sm text-[color:var(--text)]">
              Supabase environment variables are not configured yet. Public pages still render with
              seed content, but admin actions require{' '}
              <code className="font-mono text-[color:var(--accent)]">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono text-[color:var(--accent)]">VITE_SUPABASE_ANON_KEY</code>.
            </div>
          ) : null}
        </div>

        {/* ── Right login form ── */}
        <form onSubmit={onSubmit} className="space-y-6 rounded-[2rem] border border-white/10 bg-black/20 p-6">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="admin@example.com"
              className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] placeholder:text-[color:var(--muted)]/40"
            />
          </div>

          {/* FIX 15 — password field with show/hide toggle */}
          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 pr-12 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] placeholder:text-[color:var(--muted)]/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[color:var(--muted)] transition hover:text-[color:var(--text)]"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[color:var(--accent)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-black transition hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
