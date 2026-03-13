import { useNavigate } from 'react-router-dom'
import { CartItem } from '../components/CartItem'
import { PriceSummary } from '../components/PriceSummary'
import { EmptyState } from '../components/ui/EmptyState'
import { getCartDetails, useShopStore } from '../store/shopStore'

export const CartPage = () => {
  const navigate = useNavigate()
  const cart = useShopStore((state) => state.cart)
  const updateQuantity = useShopStore((state) => state.updateQuantity)
  const removeFromCart = useShopStore((state) => state.removeFromCart)
  const items = getCartDetails(cart)

  return (
    <div className="space-y-8 pb-10">
      <section>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Panier</p>
        <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Votre selection</h1>
      </section>
      {items.length === 0 ? (
        <EmptyState
          actionLabel="Voir le catalogue"
          description="Votre panier est vide pour le moment. Explorez la collection et ajoutez quelques pieces premium."
          onAction={() => navigate('/catalog')}
          title="Votre panier est vide"
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1fr,360px]">
          <div className="space-y-5">
            {items.map((item) => (
              <CartItem
                item={item}
                key={`${item.productId}-${item.size}-${item.color}`}
                onQuantityChange={(quantity) =>
                  updateQuantity(item.productId, item.size, item.color, quantity)
                }
                onRemove={() => removeFromCart(item.productId, item.size, item.color)}
              />
            ))}
          </div>
          <PriceSummary items={items} />
        </div>
      )}
    </div>
  )
}
