import { formatCategory } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { ProjectCategory } from '@/types'

const categories: Array<ProjectCategory | 'all'> = ['all', 'photography', 'video', 'editing', 'content', 'campaign']

interface CategoryFilterProps {
  value: ProjectCategory | 'all'
  onChange: (value: ProjectCategory | 'all') => void
}

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const active = value === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={cn(
              'rounded-full border px-5 py-2 text-sm tracking-[0.18em] transition duration-300',
              active
                ? 'border-[color:var(--accent)] bg-[color:var(--accent)] text-black'
                : 'border-[color:var(--border)] bg-[color:var(--card)] text-[color:var(--muted)] hover:text-[color:var(--text)]',
            )}
          >
            {category === 'all' ? 'All' : formatCategory(category)}
          </button>
        )
      })}
    </div>
  )
}
