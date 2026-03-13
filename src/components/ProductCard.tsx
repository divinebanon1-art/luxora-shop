import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatCurrency } from '../utils/currency'
import { translateCategory } from '../utils/i18n'
import { Badge } from './ui/Badge'
import { WishlistButton } from './WishlistButton'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => (
  <article className="group reveal rounded-[2rem] border border-black/8 bg-white p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card">
    <div className="relative overflow-hidden rounded-[1.6rem]">
      <Link to={`/product/${product.id}`}>
        <div className="relative h-80 w-full overflow-hidden transition duration-500 group-hover:scale-[1.02]">
          <img alt={product.name} className="h-full w-full object-cover" src={product.images[0].src} />
          <div className="absolute inset-0 flex h-full items-end bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.1))] p-5">
            <div className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white backdrop-blur-sm">
              Selection premium
            </div>
          </div>
        </div>
      </Link>
      <div className="absolute left-4 top-4">
        {product.tag ? <Badge>{product.tag}</Badge> : null}
      </div>
      <div className="absolute right-4 top-4">
        <WishlistButton productId={product.id} />
      </div>
    </div>
    <div className="mt-5 flex items-start justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">{translateCategory(product.category)}</p>
        <Link className="mt-2 block font-display text-2xl text-ink" to={`/product/${product.id}`}>
          {product.name}
        </Link>
        <p className="mt-2 max-w-[22rem] text-sm leading-6 text-black/52">{product.description}</p>
      </div>
      <div className="flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-xs text-ink">
        <Star className="h-3.5 w-3.5 fill-current" />
        {product.rating.toFixed(1)}
      </div>
    </div>
    <div className="mt-4 flex items-end justify-between gap-4">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-ink">{formatCurrency(product.price)}</span>
        {product.oldPrice ? (
          <span className="text-sm text-black/35 line-through">{formatCurrency(product.oldPrice)}</span>
        ) : null}
      </div>
      <div className="flex gap-2">
        {product.colors.slice(0, 3).map((color) => (
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/10"
            key={color.name}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  </article>
)
