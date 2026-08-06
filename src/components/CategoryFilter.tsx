import { cn, formatCategory } from '@/lib/utils'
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
            data-cursor="interactive"
            onClick={() => onChange(category)}
            style={{ cursor: 'none' }}
            className={cn(
              'px-5 py-2 rounded-full text-sm uppercase tracking-wider transition-all duration-300',
              active
                ? 'bg-[#F5A623] text-black font-semibold border border-[#F5A623]'
                : 'bg-transparent border border-[#2A2A2A] text-[#888888] hover:border-[#F5A623] hover:text-white',
            )}
          >
            {category === 'all' ? 'All' : formatCategory(category)}
          </button>
        )
      })}
    </div>
  )
}
