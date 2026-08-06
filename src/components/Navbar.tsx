import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { isCoarsePointer } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

function MagneticItem({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCoarsePointer() || !ref.current) return
    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()

    const centerX = left + width / 2
    const centerY = top + height / 2

    // Max 8px magnetic pull in any direction
    const deltaX = Math.max(-8, Math.min(8, (clientX - centerX) * 0.35))
    const deltaY = Math.max(-8, Math.min(8, (clientY - centerY) * 0.35))

    setPosition({ x: deltaX, y: deltaY })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out ${
          scrolled
            ? 'border-b border-white/5 bg-[rgba(10,10,10,0.8)] backdrop-blur-[20px]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-4">
          {/* LEFT SIDE — Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
            data-cursor="interactive"
          >
            <span className="font-display text-[22px] font-bold text-[#F5A623]">PAH</span>
            <span className="hidden items-center gap-2 font-sans text-[11px] font-normal uppercase tracking-[0.15em] text-[#888888] sm:inline-flex">
              <span className="text-[#888888]">•</span>
              Peerzada Abdul Hanan
            </span>
          </Link>

          {/* CENTER / RIGHT SIDE — Nav links (desktop magnetic) */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <MagneticItem key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    `relative block font-sans text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F5A623] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-[#F5A623]'
                        : 'text-[#888888] hover:text-[#F5F5F5]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </MagneticItem>
            ))}

            {/* ADMIN LINK */}
            <MagneticItem>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `ml-2 block rounded-full border px-3 py-1.5 font-sans text-[12px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'border-[#F5A623] text-[#F5A623]'
                      : 'border-[#2A2A2A] text-[#888888] hover:border-[#F5A623] hover:text-[#F5A623]'
                  }`
                }
              >
                Admin
              </NavLink>
            </MagneticItem>
          </nav>

          {/* MOBILE — Hamburger button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            className="flex items-center justify-center p-1 text-[#F5F5F5] transition-opacity hover:opacity-80 md:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6 text-[#F5F5F5]" /> : <Menu className="h-6 w-6 text-[#F5F5F5]" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[57px] z-40 border-b border-[#2A2A2A] bg-[#111111] p-6 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    `font-sans text-[18px] font-medium transition-colors ${
                      isActive ? 'text-[#F5A623]' : 'text-[#888888]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `mt-2 rounded-full border px-4 py-2.5 text-center font-sans text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'border-[#F5A623] text-[#F5A623]'
                      : 'border-[#2A2A2A] text-[#888888] hover:border-[#F5A623] hover:text-[#F5A623]'
                  }`
                }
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
