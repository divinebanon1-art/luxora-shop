import { Heart, Menu, ShoppingBag, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useShopStore } from '../store/shopStore'
import { cn } from '../utils/cn'

const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Catalogue', to: '/catalog' },
  { label: 'Favoris', to: '/wishlist' },
  { label: 'Admin', to: '/admin' },
]

export const Navbar = () => {
  const [open, setOpen] = useState(false)
  const cartCount = useShopStore((state) =>
    state.cart.reduce((total, line) => total + line.quantity, 0),
  )
  const wishlistCount = useShopStore((state) => state.wishlist.length)

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link className="font-display text-2xl tracking-[0.2em] text-ink" to="/">
          LUXORA
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              className={({ isActive }) =>
                cn(
                  'text-xs uppercase tracking-[0.24em] text-black/55 transition hover:text-ink',
                  isActive && 'text-ink',
                )
              }
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10"
            to="/auth"
          >
            <User className="h-4 w-4" />
          </Link>
          <Link
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10"
            to="/wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 h-4 min-w-4 rounded-full bg-ink px-1 text-[10px] leading-4 text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10"
            to="/cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 h-4 min-w-4 rounded-full bg-ink px-1 text-[10px] leading-4 text-white">
                {cartCount}
              </span>
            ) : null}
          </Link>
        </div>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-black/5 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                className="text-sm uppercase tracking-[0.18em] text-black/70"
                onClick={() => setOpen(false)}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex gap-3 pt-2">
              <Link className="rounded-full border border-black/10 px-4 py-2 text-sm" to="/auth">
                Compte
              </Link>
              <Link className="rounded-full border border-black/10 px-4 py-2 text-sm" to="/cart">
                Panier ({cartCount})
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
