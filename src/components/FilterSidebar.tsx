import { translateCategory } from '../utils/i18n'
import type { Category, FiltersState } from '../types'
import { Button } from './ui/Button'

const categories: Category[] = ['Sneakers', 'Jackets', 'T-Shirts', 'Pants', 'Accessories']
const sizes = ['XS', 'S', 'M', 'L', 'XL', '39', '40', '41', '42', '43', '44', '45', 'Taille unique']
const colors = ['Ivoire', 'Graphite', 'Pierre', 'Noir', 'Sable', 'Craie', 'Taupe', 'Brume', 'Espresso']

type FilterSidebarProps = {
  filters: FiltersState
  onToggleCategory: (value: Category) => void
  onToggleColor: (value: string) => void
  onToggleSize: (value: string) => void
  onSetPrice: (range: [number, number]) => void
  onReset: () => void
}

export const FilterSidebar = ({
  filters,
  onToggleCategory,
  onToggleColor,
  onToggleSize,
  onSetPrice,
  onReset,
}: FilterSidebarProps) => (
  <aside className="space-y-8 rounded-[2rem] border border-black/8 bg-white p-6 shadow-soft">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Filtres</p>
        <h3 className="mt-2 font-display text-3xl text-ink">Affiner la selection</h3>
      </div>
      <Button onClick={onReset} type="button" variant="ghost">
        Reinitialiser
      </Button>
    </div>
    <div>
      <p className="text-sm font-medium text-ink">Categorie</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
              filters.categories.includes(category)
                ? 'bg-ink text-white'
                : 'bg-mist text-black/60'
            }`}
            key={category}
            onClick={() => onToggleCategory(category)}
            type="button"
          >
            {translateCategory(category)}
          </button>
        ))}
      </div>
    </div>
    <div>
      <p className="text-sm font-medium text-ink">Prix maximum</p>
      <input
        className="mt-4 w-full accent-black"
        max={300}
        min={0}
        onChange={(event) => onSetPrice([0, Number(event.target.value)])}
        type="range"
        value={filters.priceRange[1]}
      />
      <p className="mt-2 text-sm text-black/55">Jusqu'a {filters.priceRange[1]} EUR</p>
    </div>
    <div>
      <p className="text-sm font-medium text-ink">Tailles</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            className={`min-w-11 rounded-full px-3 py-2 text-xs transition ${
              filters.sizes.includes(size) ? 'bg-ink text-white' : 'bg-mist text-black/60'
            }`}
            key={size}
            onClick={() => onToggleSize(size)}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
    <div>
      <p className="text-sm font-medium text-ink">Couleurs</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
              filters.colors.includes(color) ? 'bg-ink text-white' : 'bg-mist text-black/60'
            }`}
            key={color}
            onClick={() => onToggleColor(color)}
            type="button"
          >
            {color}
          </button>
        ))}
      </div>
    </div>
  </aside>
)
