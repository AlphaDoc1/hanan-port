import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

import { useUiStore } from '@/store/useUiStore'

export default function Toast() {
  const { visible, title, description, hideToast } = useUiStore()

  useEffect(() => {
    if (!visible) return

    const timeout = window.setTimeout(() => hideToast(), 3200)
    return () => window.clearTimeout(timeout)
  }, [hideToast, visible])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-6 right-6 z-[80] w-[min(92vw,24rem)] rounded-3xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-2xl"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-5 w-5 text-[color:var(--accent)]" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-[color:var(--text)]">{title}</p>
              {description ? <p className="mt-1 text-sm text-[color:var(--muted)]">{description}</p> : null}
            </div>
            <button
              type="button"
              onClick={hideToast}
              className="rounded-full p-1 text-[color:var(--muted)] transition hover:bg-white/5 hover:text-[color:var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
