import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const transparent = location.pathname === '/' && !scrolled

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition duration-300',
          transparent ? 'bg-transparent' : 'border-b border-[color:var(--border)] bg-[color:rgba(10,10,10,0.88)] backdrop-blur-xl',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link to="/" className="font-display text-2xl text-[color:var(--text)]" data-cursor="interactive">
            Hanan
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    'text-sm uppercase tracking-[0.28em] text-[color:var(--muted)] transition hover:text-[color:var(--text)]',
                    isActive && 'text-[color:var(--accent)]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/admin"
              className="rounded-full border border-[color:var(--accent)] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[color:var(--accent)] transition hover:bg-[color:var(--accent)] hover:text-black"
            >
              Admin
            </NavLink>
          </nav>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="rounded-full border border-white/10 p-2 text-[color:var(--text)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-x-4 top-24 z-40 rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className="text-sm uppercase tracking-[0.28em] text-[color:var(--text)]"
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                className="mt-2 rounded-full border border-[color:var(--accent)] px-4 py-3 text-center text-xs uppercase tracking-[0.28em] text-[color:var(--accent)]"
              >
                Admin
              </NavLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
