import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FilterSidebar } from '../components/FilterSidebar'
import { ProductGrid } from '../components/ProductGrid'
import { SearchBar } from '../components/SearchBar'
import { SortBar } from '../components/SortBar'
import { EmptyState } from '../components/ui/EmptyState'
import type { Category } from '../types'
import { useCatalogFilters } from '../hooks/useCatalogFilters'
import { translateCategory } from '../utils/i18n'

export const CatalogPage = () => {
  const [params] = useSearchParams()
  const initialCategory = params.get('category') as Category | null
  const {
    filters,
    filteredProducts,
    toggleCategory,
    toggleColor,
    toggleSize,
    setSearch,
    setSort,
    setPriceRange,
    reset,
  } = useCatalogFilters()

  useEffect(() => {
    if (initialCategory && !filters.categories.includes(initialCategory)) {
      toggleCategory(initialCategory)
    }
  }, [filters.categories, initialCategory, toggleCategory])

  return (
    <div className="space-y-8 pb-10">
      <section className="luxora-grid overflow-hidden rounded-[2.6rem] bg-[#faf7f2] px-6 py-8 shadow-soft sm:px-8 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr,280px] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Catalogue</p>
            <h1 className="mt-4 font-display text-5xl text-ink sm:text-6xl">Essentiels premium, selectionnes avec soin.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-black/60">
              Parcourez une collection originale de pieces premium, avec filtres responsives,
              recherche et tri.
            </p>
          </div>
          <div className="rounded-[1.8rem] border border-black/8 bg-white/70 p-5 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.24em] text-black/38">Selection visible</p>
            <p className="mt-3 font-display text-3xl text-ink">{filteredProducts.length}</p>
            <p className="mt-2 text-sm leading-7 text-black/58">Produits visibles dans la selection actuelle.</p>
          </div>
        </div>
      </section>
      <div className="grid gap-6 xl:grid-cols-[320px,1fr]">
        <FilterSidebar
          filters={filters}
          onReset={reset}
          onSetPrice={setPriceRange}
          onToggleCategory={toggleCategory}
          onToggleColor={toggleColor}
          onToggleSize={toggleSize}
        />
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <SearchBar onChange={setSearch} value={filters.search} />
              <SortBar onChange={setSort} value={filters.sort} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {filters.categories.map((category) => (
                <span
                  className="rounded-full bg-mist px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-black/55"
                  key={category}
                >
                  {translateCategory(category)}
                </span>
              ))}
              {filters.colors.map((color) => (
                <span
                  className="rounded-full bg-mist px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-black/55"
                  key={color}
                >
                  {color}
                </span>
              ))}
              {filters.sizes.map((size) => (
                <span
                  className="rounded-full bg-mist px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-black/55"
                  key={size}
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-black/55">{filteredProducts.length} produits</p>
            <p className="text-xs uppercase tracking-[0.2em] text-black/35">Edit premium minimal</p>
          </div>
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <EmptyState
              title="Aucun produit ne correspond"
              description="Essayez d elargir les filtres ou de rechercher une autre categorie, taille ou couleur."
              actionLabel="Reinitialiser les filtres"
              onAction={reset}
            />
          )}
        </div>
      </div>
    </div>
  )
}
