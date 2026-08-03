import { homeStats } from '@/lib/siteContent'

export default function StatsBar() {
  return (
    <section className="border-y border-[color:var(--border)] bg-[color:var(--surface)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-4 md:px-10">
        {homeStats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="font-display text-4xl text-[color:var(--accent)]">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-[color:var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
