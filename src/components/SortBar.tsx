import type { SortOption } from '../types'

const options: { label: string; value: SortOption }[] = [
  { label: 'En avant', value: 'featured' },
  { label: 'Prix croissant', value: 'price-asc' },
  { label: 'Prix decroissant', value: 'price-desc' },
  { label: 'Plus populaires', value: 'popular' },
  { label: 'Nouveautes', value: 'newest' },
]

type SortBarProps = {
  value: SortOption
  onChange: (value: SortOption) => void
}

export const SortBar = ({ value, onChange }: SortBarProps) => (
  <select
    className="h-12 rounded-2xl border border-black/10 bg-white px-4 text-sm text-ink outline-none"
    onChange={(event) => onChange(event.target.value as SortOption)}
    value={value}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
)
