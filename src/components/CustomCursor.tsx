import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

import { isCoarsePointer } from '@/lib/utils'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Outer ring follows cursor with lerp / spring lag
  const ringX = useSpring(mouseX, { damping: 25, stiffness: 200 })
  const ringY = useSpring(mouseY, { damping: 25, stiffness: 200 })

  const [interactive, setInteractive] = useState(false)
  const [isOverImage, setIsOverImage] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const isTouch = useMemo(() => isCoarsePointer(), [])

  useEffect(() => {
    if (isTouch) return

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
    }

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const img = target?.closest('img, video, [data-cursor="image"]')
      const linkOrBtn = target?.closest('a, button, [data-cursor="interactive"]')

      if (img) {
        setIsOverImage(true)
        setInteractive(false)
      } else if (linkOrBtn) {
        setIsOverImage(false)
        setInteractive(true)
      } else {
        setIsOverImage(false)
        setInteractive(false)
      }
    }

    const handleDown = () => setClicking(true)
    const handleUp = () => setClicking(false)

    const handleClick = () => {
      if (isOverImage) {
        setIsClicking(true)
        setTimeout(() => setIsClicking(false), 200)
      }
    }

    // Direct event listeners on all <img> elements as requested
    const images = document.querySelectorAll('img')
    const enter = () => setIsOverImage(true)
    const leave = () => setIsOverImage(false)

    images.forEach((img) => {
      img.addEventListener('mouseenter', enter)
      img.addEventListener('mouseleave', leave)
    })

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('click', handleClick)

    return () => {
      images.forEach((img) => {
        img.removeEventListener('mouseenter', enter)
        img.removeEventListener('mouseleave', leave)
      })
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('click', handleClick)
    }
  }, [isTouch, mouseX, mouseY, isOverImage])

  if (isTouch) return null

  return (
    <>
      {/* Inner Dot — follows cursor exactly, hidden when hovering image */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5A623] md:block"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: isOverImage ? 0 : 1,
          pointerEvents: 'none',
        }}
      />

      {/* Outer Ring — 32px default, 60px interactive, 80px on image */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden items-center justify-center rounded-full border border-[#F5A623] md:flex"
        style={{
          x: ringX,
          y: ringY,
          backgroundColor: isOverImage ? 'rgba(0, 0, 0, 0.3)' : 'transparent',
          borderColor: isClicking ? '#ffffff' : isOverImage ? 'rgba(245, 166, 35, 0.6)' : '#F5A623',
          backdropFilter: isOverImage ? 'blur(4px)' : 'none',
          WebkitBackdropFilter: isOverImage ? 'blur(4px)' : 'none',
          pointerEvents: 'none',
        }}
        animate={{
          width: isOverImage ? 80 : interactive ? 60 : 32,
          height: isOverImage ? 80 : interactive ? 60 : 32,
          marginLeft: isOverImage ? -40 : interactive ? -30 : -16,
          marginTop: isOverImage ? -40 : interactive ? -30 : -16,
          scale: isClicking ? 1.4 : 1,
          scaleX: clicking && !isClicking ? 0.7 : 1,
          scaleY: clicking && !isClicking ? 1.3 : 1,
          opacity: interactive || isOverImage ? 0.95 : 0.6,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {isOverImage ? (
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'rotateCursorText 4s linear infinite',
              pointerEvents: 'none',
            }}
          >
            <defs>
              <path
                id="cursorCircle"
                d="M 40,40 m -28,0 a 28,28 0 1,1 56,0 a 28,28 0 1,1 -56,0"
              />
            </defs>
            <text
              fontSize="9"
              fill={isClicking ? '#ffffff' : '#F5A623'}
              fontFamily="Inter, sans-serif"
              fontWeight="600"
              letterSpacing="4"
            >
              <textPath href="#cursorCircle">
                VIEW · VIEW · VIEW ·
              </textPath>
            </text>
          </svg>
        ) : null}
      </motion.div>
    </>
  )
}
