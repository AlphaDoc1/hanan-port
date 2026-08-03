import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

import { isCoarsePointer } from '@/lib/utils'

export default function CustomCursor() {
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { damping: 30, stiffness: 300 })
  const y = useSpring(pointerY, { damping: 30, stiffness: 300 })
  const [interactive, setInteractive] = useState(false)
  const isTouch = useMemo(() => isCoarsePointer(), [])

  useEffect(() => {
    if (isTouch) return

    const handleMove = (event: MouseEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
    }

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      setInteractive(Boolean(target?.closest('a, button, img, video, [data-cursor="interactive"]')))
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
    }
  }, [isTouch, pointerX, pointerY])

  if (isTouch) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full mix-blend-difference md:block"
      style={{
        x,
        y,
        width: interactive ? 40 : 16,
        height: interactive ? 40 : 16,
        marginLeft: interactive ? -20 : -8,
        marginTop: interactive ? -20 : -8,
        backgroundColor: interactive ? '#ffffff' : 'var(--accent)',
      }}
    />
  )
}
