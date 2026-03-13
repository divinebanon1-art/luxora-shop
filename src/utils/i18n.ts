import type { Category, ProductTag } from '../types'

export const translateCategory = (category: Category) => {
  const labels: Record<Category, string> = {
    Sneakers: 'Sneakers',
    Jackets: 'Vestes',
    'T-Shirts': 'T-shirts',
    Pants: 'Pantalons',
    Accessories: 'Accessoires',
  }

  return labels[category]
}

export const translateTag = (tag: ProductTag) => {
  const labels: Record<ProductTag, string> = {
    New: 'Nouveau',
    'Best Seller': 'Best Seller',
    Limited: 'Edition limitee',
  }

  return labels[tag]
}
