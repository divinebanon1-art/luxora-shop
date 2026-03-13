import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products } from '../data/products'
import type { CartLine, EnrichedCartLine } from '../types'

type ShopState = {
  cart: CartLine[]
  wishlist: string[]
  addToCart: (line: CartLine) => void
  removeFromCart: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
}

const lineMatch = (line: CartLine, productId: string, size: string, color: string) =>
  line.productId === productId && line.size === size && line.color === color

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      addToCart: (line) =>
        set((state) => {
          const existing = state.cart.find((item) =>
            lineMatch(item, line.productId, line.size, line.color),
          )

          if (!existing) {
            return { cart: [...state.cart, line] }
          }

          return {
            cart: state.cart.map((item) =>
              lineMatch(item, line.productId, line.size, line.color)
                ? { ...item, quantity: item.quantity + line.quantity }
                : item,
            ),
          }
        }),
      removeFromCart: (productId, size, color) =>
        set((state) => ({
          cart: state.cart.filter((item) => !lineMatch(item, productId, size, color)),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => !lineMatch(item, productId, size, color))
              : state.cart.map((item) =>
                  lineMatch(item, productId, size, color) ? { ...item, quantity } : item,
                ),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      isWishlisted: (productId) => get().wishlist.includes(productId),
    }),
    {
      name: 'luxora-shop-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    },
  ),
)

export const getCartDetails = (cart: CartLine[]): EnrichedCartLine[] =>
  cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? [{ ...line, product }] : []
  })
