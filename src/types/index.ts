export type Category =
  | 'Sneakers'
  | 'Jackets'
  | 'T-Shirts'
  | 'Pants'
  | 'Accessories'

export type ProductTag = 'New' | 'Best Seller' | 'Limited'

export type ProductColor = {
  name: string
  hex: string
}

export type ProductImage = {
  id: string
  label: string
  tone: string
  src: string
}

export type Product = {
  id: string
  name: string
  category: Category
  price: number
  oldPrice?: number
  rating: number
  colors: ProductColor[]
  sizes: string[]
  stock: number
  description: string
  images: ProductImage[]
  tag?: ProductTag
  popularity: number
  isNew: boolean
}

export type CartLine = {
  productId: string
  quantity: number
  size: string
  color: string
}

export type EnrichedCartLine = CartLine & {
  product: Product
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'popular'
  | 'newest'

export type FiltersState = {
  categories: Category[]
  colors: string[]
  sizes: string[]
  priceRange: [number, number]
  search: string
  sort: SortOption
}
