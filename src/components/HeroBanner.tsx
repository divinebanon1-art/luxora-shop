import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export const HeroBanner = () => (
  <section className="reveal luxora-grid overflow-hidden rounded-[2.8rem] bg-hero-glow px-6 py-8 shadow-card sm:px-10 sm:py-12 lg:px-14 lg:py-14">
    <div className="grid items-end gap-10 lg:grid-cols-[1.15fr,0.85fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.32em] text-black/45">Essentiels premium en mouvement</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-none text-ink sm:text-6xl lg:text-7xl">
          Une allure plus nette pour le quotidien.
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-black/60 sm:text-base">
          LUXORA SHOP melange lignes epurees, confort inspire du sportswear et direction
          artistique premium pour une experience e-commerce originale et presentable.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black"
            to="/catalog"
          >
            Voir la collection
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            className="inline-flex items-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-ink transition hover:bg-black hover:text-white"
            to="/admin"
          >
            Voir le dashboard
          </Link>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[1.6rem] border border-white/50 bg-white/60 px-4 py-4 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.24em] text-black/40">Livraison</p>
            <p className="mt-2 text-sm text-ink">Livraison offerte sur les commandes selectionnees.</p>
          </div>
          <div className="rounded-[1.6rem] border border-white/50 bg-white/60 px-4 py-4 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.24em] text-black/40">Selection</p>
            <p className="mt-2 text-sm text-ink">Une collection resserree avec un rythme visuel premium.</p>
          </div>
          <div className="rounded-[1.6rem] border border-white/50 bg-white/60 px-4 py-4 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.24em] text-black/40">Construit avec</p>
            <p className="mt-2 text-sm text-ink">React, TypeScript, Tailwind et Zustand.</p>
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="floating-panel rounded-[2rem] bg-[linear-gradient(135deg,#f4ede3,#cdb79e)] p-6 shadow-soft">
          <div className="h-64 rounded-[1.5rem] border border-white/35 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0.02))]" />
          <p className="mt-4 text-xs uppercase tracking-[0.26em] text-black/50">Selection studio</p>
          <p className="mt-2 font-display text-2xl text-ink">Nouvelles couches en tons chauds</p>
        </div>
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,#282828,#78716c)] p-6 text-white shadow-soft sm:translate-y-10">
          <div className="h-64 rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),rgba(255,255,255,0.02)_55%)]" />
          <p className="mt-4 text-xs uppercase tracking-[0.26em] text-white/60">Edition limitee</p>
          <p className="mt-2 font-display text-2xl">Chaussures a l energie sculptee</p>
        </div>
      </div>
    </div>
  </section>
)
