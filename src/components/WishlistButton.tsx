import { Heart } from 'lucide-react'
import { toast } from 'sonner'
import { useShopStore } from '../store/shopStore'
import { cn } from '../utils/cn'

type WishlistButtonProps = {
  productId: string
  className?: string
}

export const WishlistButton = ({ productId, className }: WishlistButtonProps) => {
  const toggleWishlist = useShopStore((state) => state.toggleWishlist)
  const isWishlisted = useShopStore((state) => state.isWishlisted(productId))

  const handleClick = () => {
    toggleWishlist(productId)
    toast.success(isWishlisted ? 'Retire des favoris' : 'Ajoute aux favoris')
  }

  return (
    <button
      aria-label="Basculer le favori"
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-ink transition hover:border-black/20 hover:bg-white',
        className,
      )}
      onClick={handleClick}
      type="button"
    >
      <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} />
    </button>
  )
}
