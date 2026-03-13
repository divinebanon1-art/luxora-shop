import { Link } from 'react-router-dom'

export const Footer = () => (
  <footer className="mt-20 border-t border-black/5 bg-[#faf7f2]">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr,1fr,1fr] lg:px-8">
      <div>
        <p className="font-display text-3xl text-ink">LUXORA SHOP</p>
        <p className="mt-4 max-w-md text-sm leading-7 text-black/60">
          Un concept e-commerce premium imagine pour une collection mode et sportswear, rapide,
          soignee et presentable dans un portfolio.
        </p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Navigation</p>
        <div className="mt-4 flex flex-col gap-3 text-sm text-black/65">
          <Link to="/">Accueil</Link>
          <Link to="/catalog">Catalogue</Link>
          <Link to="/wishlist">Favoris</Link>
          <Link to="/checkout">Paiement</Link>
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Experience</p>
        <div className="mt-4 flex flex-col gap-3 text-sm text-black/65">
          <span>Interface premium responsive</span>
          <span>Panier et favoris persistants</span>
          <span>Dashboard admin mocke</span>
          <span>Architecture Tailwind + TypeScript</span>
        </div>
      </div>
    </div>
  </footer>
)
