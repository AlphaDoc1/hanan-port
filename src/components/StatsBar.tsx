import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import { homeStats } from '@/lib/siteContent'

function CountUpNumber({ targetValue }: { targetValue: string }) {
  const [displayValue, setDisplayValue] = useState('0')
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    // Parse number and suffix e.g. "1.5M+", "150+", "7000+"
    const rawNumberStr = targetValue.replace(/[^0-9.]/g, '')
    const targetNumber = Number.parseFloat(rawNumberStr) || 0
    const suffix = targetValue.replace(/[0-9.]/g, '')

    const duration = 2000
    const startTimestamp = performance.now()

    const animateCount = (now: number) => {
      const elapsed = now - startTimestamp
      const progress = Math.min(1, elapsed / duration)
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const currentVal = targetNumber * easedProgress

      if (targetValue.includes('M')) {
        setDisplayValue(`${currentVal.toFixed(1)}${suffix}`)
      } else {
        setDisplayValue(`${Math.floor(currentVal)}${suffix}`)
      }

      if (progress < 1) {
        requestAnimationFrame(animateCount)
      }
    }

    requestAnimationFrame(animateCount)
  }, [isInView, targetValue])

  return (
    <p ref={ref} className="font-display text-5xl font-bold text-[#F5A623]">
      {displayValue}
    </p>
  )
}

export default function StatsBar() {
  return (
    <section className="border-y border-[#2A2A2A] bg-[#111111]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-4 md:px-10">
        {homeStats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <CountUpNumber targetValue={stat.value} />
            <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#888888]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
