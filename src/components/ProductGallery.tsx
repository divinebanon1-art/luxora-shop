import { useState } from 'react'
import type { Product } from '../types'

type ProductGalleryProps = {
  product: Product
}

export const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = product.images[activeIndex]

  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] p-4 shadow-card" style={{ background: active.tone }}>
        <div className="relative h-[32rem] overflow-hidden rounded-[1.6rem] border border-white/20">
          <img alt={product.name} className="h-full w-full object-cover" src={active.src} />
          <div className="absolute inset-0 flex items-end bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(0,0,0,0.2))] p-6">
            <p className="rounded-full bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.24em] text-ink">
              {active.label}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {product.images.map((image, index) => (
          <button
            className={`rounded-[1.5rem] p-3 transition ${
              activeIndex === index ? 'ring-2 ring-black/20' : 'ring-1 ring-black/8'
            }`}
            key={image.id}
            onClick={() => setActiveIndex(index)}
            style={{ background: image.tone }}
            type="button"
          >
            <img
              alt={`${product.name} ${image.label}`}
              className="h-28 w-full rounded-[1rem] border border-white/20 object-cover"
              src={image.src}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
