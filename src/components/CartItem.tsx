import { Trash2 } from 'lucide-react'
import type { EnrichedCartLine } from '../types'
import { formatCurrency } from '../utils/currency'
import { translateCategory } from '../utils/i18n'
import { QuantitySelector } from './QuantitySelector'

type CartItemProps = {
  item: EnrichedCartLine
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export const CartItem = ({ item, onQuantityChange, onRemove }: CartItemProps) => (
  <article className="grid gap-5 rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft sm:grid-cols-[180px,1fr]">
    <div className="overflow-hidden rounded-[1.5rem]">
      <img alt={item.product.name} className="h-44 w-full rounded-[1.2rem] object-cover" src={item.product.images[0].src} />
    </div>
    <div className="flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/40">{translateCategory(item.product.category)}</p>
          <h3 className="mt-2 font-display text-3xl text-ink">{item.product.name}</h3>
          <p className="mt-3 text-sm text-black/55">
            Taille {item.size} . Couleur {item.color}
          </p>
        </div>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10"
          onClick={onRemove}
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <QuantitySelector onChange={onQuantityChange} value={item.quantity} />
        <div className="text-right">
          <p className="text-sm text-black/45">Total article</p>
          <p className="text-2xl font-semibold text-ink">
            {formatCurrency(item.product.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  </article>
)
