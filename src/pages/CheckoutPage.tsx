import type { FormEvent } from 'react'
import { useState } from 'react'
import { toast } from 'sonner'
import { PriceSummary } from '../components/PriceSummary'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { getCartDetails, useShopStore } from '../store/shopStore'

export const CheckoutPage = () => {
  const cart = useShopStore((state) => state.cart)
  const clearCart = useShopStore((state) => state.clearCart)
  const items = getCartDetails(cart)
  const [payment, setPayment] = useState('Carte')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    toast.success('Paiement simule avec succes')
    clearCart()
  }

  return (
    <div className="space-y-8 pb-10">
      <section>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Paiement</p>
        <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Finalisation securisee</h1>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1fr,360px]">
        <form
          className="space-y-5 rounded-[2rem] border border-black/8 bg-white p-6 shadow-soft"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input placeholder="Nom complet" required />
            <Input placeholder="Adresse email" required type="email" />
          </div>
          <Input placeholder="Adresse" required />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input placeholder="Ville" required />
            <Input placeholder="Code postal" required />
          </div>
          <Input placeholder="Pays" required />
          <div>
            <p className="mb-3 text-sm font-medium text-ink">Mode de paiement</p>
            <div className="flex flex-wrap gap-3">
              {['Carte', 'PayPal', 'Virement'].map((method) => (
                <button
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    payment === method ? 'bg-ink text-white' : 'bg-mist text-black/65'
                  }`}
                  key={method}
                  onClick={() => setPayment(method)}
                  type="button"
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
          <Button fullWidth type="submit">
            Confirmer la commande
          </Button>
        </form>
        <PriceSummary ctaLabel="Commande relue" ctaLink="/checkout" items={items} />
      </div>
    </div>
  )
}
