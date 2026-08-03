import { motion } from 'framer-motion'

import { brandNames } from '@/lib/siteContent'

const repeatedBrands = [...brandNames, ...brandNames]

export default function ClientsMarquee() {
  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] py-4">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 18, ease: 'linear', repeat: Number.POSITIVE_INFINITY }}
        className="flex w-max items-center gap-4 px-4"
      >
        {repeatedBrands.map((brand, index) => (
          <div
            key={`${brand}-${index}`}
            className="rounded-full border border-white/10 px-5 py-2 text-sm uppercase tracking-[0.24em] text-[color:var(--text)]"
          >
            {brand}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
