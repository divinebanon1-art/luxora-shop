import { Link } from 'react-router-dom'
import { ProductGrid } from '../components/ProductGrid'
import { EmptyState } from '../components/ui/EmptyState'
import { products } from '../data/products'
import { useShopStore } from '../store/shopStore'

export const WishlistPage = () => {
  const wishlist = useShopStore((state) => state.wishlist)
  const items = products.filter((product) => wishlist.includes(product.id))

  return (
    <div className="space-y-8 pb-10">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/40">Favoris</p>
          <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Vos pieces sauvegardees</h1>
        </div>
        <Link className="text-sm uppercase tracking-[0.18em] text-black/45" to="/catalog">
          Continuer la visite
        </Link>
      </section>
      {items.length > 0 ? (
        <ProductGrid products={items} />
      ) : (
        <EmptyState
          title="La liste de favoris est vide"
          description="Ajoutez des produits pour les retrouver plus tard et composer votre propre edit."
        />
      )}
    </div>
  )
}
