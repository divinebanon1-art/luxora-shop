import { Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ProductGallery } from '../components/ProductGallery'
import { ProductGrid } from '../components/ProductGrid'
import { QuantitySelector } from '../components/QuantitySelector'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { WishlistButton } from '../components/WishlistButton'
import { products } from '../data/products'
import { useShopStore } from '../store/shopStore'
import { formatCurrency } from '../utils/currency'
import { translateCategory } from '../utils/i18n'

export const ProductDetailPage = () => {
  const { productId = '' } = useParams()
  const product = products.find((item) => item.id === productId)
  const addToCart = useShopStore((state) => state.addToCart)
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? 'M')
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name ?? 'Noir')
  const [quantity, setQuantity] = useState(1)

  const relatedProducts = useMemo(
    () =>
      products
        .filter((item) => item.category === product?.category && item.id !== product?.id)
        .slice(0, 3),
    [product],
  )

  if (!product) {
    return <Navigate replace to="/404" />
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      quantity,
      size: selectedSize,
      color: selectedColor,
    })
    toast.success('Ajoute au panier')
  }

  return (
    <div className="space-y-14 pb-10">
      <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
        <ProductGallery product={product} />
        <div className="sticky top-24 h-fit rounded-[2.5rem] border border-black/8 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex items-center justify-between gap-4">
            {product.tag ? <Badge>{product.tag}</Badge> : <span />}
            <WishlistButton productId={product.id} />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.28em] text-black/40">{translateCategory(product.category)}</p>
          <h1 className="mt-3 font-display text-5xl text-ink">{product.name}</h1>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-sm text-ink">
              <Star className="h-4 w-4 fill-current" />
              {product.rating.toFixed(1)}
            </div>
            <p className="text-sm text-black/55">{product.stock} pieces disponibles</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-3xl font-semibold text-ink">{formatCurrency(product.price)}</span>
            {product.oldPrice ? (
              <span className="text-lg text-black/35 line-through">
                {formatCurrency(product.oldPrice)}
              </span>
            ) : null}
          </div>
          <p className="mt-6 text-sm leading-7 text-black/65">{product.description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.4rem] bg-mist px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-black/38">Matiere</p>
              <p className="mt-2 text-sm text-ink">Finition premium douce</p>
            </div>
            <div className="rounded-[1.4rem] bg-mist px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-black/38">Coupe</p>
              <p className="mt-2 text-sm text-ink">Silhouette moderne et valorisante</p>
            </div>
            <div className="rounded-[1.4rem] bg-mist px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-black/38">Stock</p>
              <p className="mt-2 text-sm text-ink">{product.stock} unites prêtes</p>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-sm font-medium text-ink">Choisir une taille</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  className={`min-w-12 rounded-full px-4 py-2 text-sm transition ${
                    selectedSize === size ? 'bg-ink text-white' : 'bg-mist text-black/60'
                  }`}
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <p className="text-sm font-medium text-ink">Choisir une couleur</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  className={`flex items-center gap-3 rounded-full px-4 py-2 text-sm transition ${
                    selectedColor === color.name ? 'bg-ink text-white' : 'bg-mist text-black/60'
                  }`}
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  type="button"
                >
                  <span
                    className="h-4 w-4 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuantitySelector onChange={setQuantity} value={quantity} />
            <Button className="min-w-[220px]" onClick={handleAddToCart} type="button">
              Ajouter au panier
            </Button>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-black/35">
            Retours gratuits sous 14 jours sur cette experience mockee
          </p>
        </div>
      </div>
      <section className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/40">Completer le look</p>
          <h2 className="mt-3 font-display text-4xl text-ink">Selections associees</h2>
        </div>
        <ProductGrid products={relatedProducts} />
      </section>
    </div>
  )
}
