import { motion } from 'framer-motion'

import { brandNames } from '@/lib/siteContent'

const repeatedBrands = [...brandNames, ...brandNames, ...brandNames]

export default function ClientsMarquee() {
  return (
    <div
      className="overflow-hidden py-4"
      style={{
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-33.33%'] }}
        transition={{ duration: 15, ease: 'linear', repeat: Number.POSITIVE_INFINITY }}
        className="flex w-max items-center gap-6 px-4"
      >
        {repeatedBrands.map((brand, index) => (
          <div
            key={`${brand}-${index}`}
            className="cursor-pointer rounded-full border border-white/10 bg-[#111111] px-6 py-2.5 text-sm uppercase tracking-[0.24em] text-[#888888] transition-all duration-300 hover:scale-105 hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            {brand}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
