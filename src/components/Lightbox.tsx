import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

import type { ProjectMedia } from '@/types'

interface LightboxProps {
  media: ProjectMedia[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function Lightbox({ media, activeIndex, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + media.length) % media.length)
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % media.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, media.length, onClose, onNavigate])

  const activeMedia = activeIndex === null ? null : media[activeIndex]

  return (
    <AnimatePresence>
      {activeMedia ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 px-16"
          onClick={onClose}
        >
          {/* Close button — top-right, does NOT overlap chevrons */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 rounded-full border border-white/10 p-3 text-white transition hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left chevron — vertically centered, left edge */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onNavigate((activeIndex - 1 + media.length) % media.length)
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 p-3 text-white transition hover:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Image container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="max-h-[86vh] max-w-5xl overflow-hidden rounded-[2rem] border border-white/10"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeMedia.public_url}
              alt={activeMedia.caption ?? 'Project image'}
              className="max-h-[86vh] w-full object-contain"
            />
          </motion.div>

          {/* Right chevron — vertically centered, right edge (clear of close btn which is top-4) */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onNavigate((activeIndex + 1) % media.length)
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 p-3 text-white transition hover:bg-white/10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
