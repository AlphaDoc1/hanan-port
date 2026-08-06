import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import CustomCursor from '@/components/CustomCursor'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import Toast from '@/components/Toast'
import About from '@/pages/About'
import CaseStudy from '@/pages/CaseStudy'
import Contact from '@/pages/Contact'
import Home from '@/pages/Home'
import Work from '@/pages/Work'
import Dashboard from '@/pages/admin/Dashboard'
import Login from '@/pages/admin/Login'
import ProjectForm from '@/pages/admin/ProjectForm'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function PageCurtainTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname} className="relative w-full">
        {/* Curtain Wipe Overlay */}
        <motion.div
          className="fixed inset-0 z-[90] pointer-events-none bg-[#111111] border-r-2 border-[#F5A623]"
          initial={{ scaleX: 1, transformOrigin: 'left' }}
          animate={{ scaleX: 0, transformOrigin: 'right' }}
          exit={{ scaleX: 1, transformOrigin: 'left' }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          {children}
        </motion.main>
      </div>
    </AnimatePresence>
  )
}

function AppShell() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <ScrollToTop />
      <CustomCursor />
      <Navbar />
      <PageCurtainTransition>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Login />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/projects/new"
            element={
              <ProtectedRoute>
                <ProjectForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/projects/:id"
            element={
              <ProtectedRoute>
                <ProjectForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </PageCurtainTransition>
      <Footer />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
