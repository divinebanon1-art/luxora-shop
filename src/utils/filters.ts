import type { FiltersState, Product } from '../types'

export const defaultFilters: FiltersState = {
  categories: [],
  colors: [],
  sizes: [],
  priceRange: [0, 300],
  search: '',
  sort: 'featured',
}

export const filterProducts = (items: Product[], filters: FiltersState) => {
  const query = filters.search.trim().toLowerCase()

  const filtered = items.filter((product) => {
    const matchCategory =
      filters.categories.length === 0 || filters.categories.includes(product.category)
    const matchColor =
      filters.colors.length === 0 ||
      product.colors.some((color) => filters.colors.includes(color.name))
    const matchSize =
      filters.sizes.length === 0 ||
      product.sizes.some((size) => filters.sizes.includes(size))
    const matchPrice =
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    const matchSearch =
      query.length === 0 ||
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(query)

    return matchCategory && matchColor && matchSize && matchPrice && matchSearch
  })

  switch (filters.sort) {
    case 'price-asc':
      return [...filtered].sort((a, b) => a.price - b.price)
    case 'price-desc':
      return [...filtered].sort((a, b) => b.price - a.price)
    case 'popular':
      return [...filtered].sort((a, b) => b.popularity - a.popularity)
    case 'newest':
      return [...filtered].sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity,
      )
    default:
      return [...filtered].sort(
        (a, b) => Number(Boolean(b.tag)) - Number(Boolean(a.tag)) || b.popularity - a.popularity,
      )
  }
}
