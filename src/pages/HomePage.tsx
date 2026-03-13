import { Link } from 'react-router-dom'
import { CategorySection } from '../components/CategorySection'
import { HeroBanner } from '../components/HeroBanner'
import { ProductGrid } from '../components/ProductGrid'
import { featuredProducts, newArrivals } from '../data/products'

export const HomePage = () => (
  <div className="space-y-16 pb-10">
    <HeroBanner />
    <section className="grid gap-4 rounded-[2.4rem] bg-[#111111] p-5 text-white shadow-card sm:grid-cols-3 sm:p-6">
      <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">01</p>
        <p className="mt-3 font-display text-2xl">Presentation editoriale</p>
        <p className="mt-2 text-sm leading-7 text-white/65">Une direction artistique pensee comme une campagne premium, pas comme un simple template.</p>
      </div>
      <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">02</p>
        <p className="mt-3 font-display text-2xl">Decouverte rapide</p>
        <p className="mt-2 text-sm leading-7 text-white/65">Recherche, filtres, tri et favoris restent immediats et simples a utiliser.</p>
      </div>
      <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">03</p>
        <p className="mt-3 font-display text-2xl">Architecture portfolio-ready</p>
        <p className="mt-2 text-sm leading-7 text-white/65">Structure claire, composants reutilisables et donnees mockees prêtes a montrer.</p>
      </div>
    </section>
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/40">Categories</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Une selection pensee autrement</h2>
        </div>
        <Link className="text-sm uppercase tracking-[0.2em] text-black/50" to="/catalog">
          Voir le catalogue
        </Link>
      </div>
      <CategorySection />
    </section>
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">En avant</p>
        <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Le meilleur de l edit actuel</h2>
      </div>
      <ProductGrid products={featuredProducts} />
    </section>
    <section className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
      <div className="reveal rounded-[2.7rem] bg-[linear-gradient(135deg,#111111,#5f5a55)] p-8 text-white shadow-card sm:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/55">Note de campagne</p>
        <h2 className="mt-4 max-w-lg font-display text-4xl leading-tight sm:text-5xl">
          Un systeme premium, net et coherent de l accueil au paiement.
        </h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
          Construit avec React, Vite, TypeScript, Tailwind et Zustand, le projet cherche un rendu
          editorial, elegant et facilement reutilisable.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Direction visuelle</p>
            <p className="mt-2 text-sm text-white/75">Palette neutre, gradients en couches et espace premium tres propre.</p>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Qualite UX</p>
            <p className="mt-2 text-sm text-white/75">Des etats soignes pour les vues vides, les actions et le parcours d achat.</p>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/40">Nouveautes</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Dernieres sorties premium</h2>
        </div>
        <ProductGrid products={newArrivals} />
      </div>
    </section>
  </div>
)
