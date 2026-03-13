import { useCallback, useMemo, useState } from 'react'
import { products } from '../data/products'
import type { Category, FiltersState, SortOption } from '../types'
import { defaultFilters, filterProducts } from '../utils/filters'

export const useCatalogFilters = () => {
  const [filters, setFilters] = useState<FiltersState>(defaultFilters)

  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters])

  const toggleCategory = useCallback((value: Category) => {
    setFilters((current) => ({
      ...current,
      categories: current.categories.includes(value)
        ? current.categories.filter((item) => item !== value)
        : [...current.categories, value],
    }))
  }, [])

  const toggleColor = useCallback((value: string) => {
    setFilters((current) => ({
      ...current,
      colors: current.colors.includes(value)
        ? current.colors.filter((item) => item !== value)
        : [...current.colors, value],
    }))
  }, [])

  const toggleSize = useCallback((value: string) => {
    setFilters((current) => ({
      ...current,
      sizes: current.sizes.includes(value)
        ? current.sizes.filter((item) => item !== value)
        : [...current.sizes, value],
    }))
  }, [])

  const setSearch = useCallback((value: string) => {
    setFilters((current) => ({ ...current, search: value }))
  }, [])

  const setSort = useCallback((value: SortOption) => {
    setFilters((current) => ({ ...current, sort: value }))
  }, [])

  const setPriceRange = useCallback((range: [number, number]) => {
    setFilters((current) => ({ ...current, priceRange: range }))
  }, [])

  const reset = useCallback(() => setFilters(defaultFilters), [])

  return {
    filters,
    filteredProducts,
    toggleCategory,
    toggleColor,
    toggleSize,
    setSearch,
    setSort,
    setPriceRange,
    reset,
  }
}
