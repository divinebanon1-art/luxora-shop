import { Link } from 'react-router-dom'
import type { EnrichedCartLine } from '../types'
import { formatCurrency } from '../utils/currency'

type PriceSummaryProps = {
  items: EnrichedCartLine[]
  ctaLabel?: string
  ctaLink?: string
}

export const PriceSummary = ({
  items,
  ctaLabel = 'Passer au paiement',
  ctaLink = '/checkout',
}: PriceSummaryProps) => {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  const shipping = subtotal > 0 ? 18 : 0
  const total = subtotal + shipping

  return (
    <aside className="rounded-[2rem] border border-black/8 bg-[#faf7f2] p-6 shadow-soft">
      <p className="text-xs uppercase tracking-[0.24em] text-black/40">Recapitulatif</p>
      <h3 className="mt-3 font-display text-3xl text-ink">Vue de la commande</h3>
      <div className="mt-8 space-y-4 text-sm text-black/60">
        <div className="flex items-center justify-between">
          <span>Sous-total</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Livraison</span>
          <span>{formatCurrency(shipping)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-black/10 pt-4 text-lg font-semibold text-ink">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
      <Link
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black"
        to={ctaLink}
      >
        {ctaLabel}
      </Link>
    </aside>
  )
}
