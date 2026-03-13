import { Link } from 'react-router-dom'

export const NotFoundPage = () => (
  <div className="flex min-h-[65vh] items-center justify-center">
    <div className="max-w-xl rounded-[2.5rem] border border-black/8 bg-white p-8 text-center shadow-card sm:p-10">
      <p className="text-xs uppercase tracking-[0.28em] text-black/40">404</p>
      <h1 className="mt-4 font-display text-5xl text-ink">Cette page est sortie du cadre.</h1>
      <p className="mt-5 text-sm leading-7 text-black/60">
        Cette route n existe pas ou a ete deplacee. Revenez a l accueil pour continuer la visite.
      </p>
      <Link
        className="mt-8 inline-flex items-center rounded-full bg-ink px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black"
        to="/"
      >
        Retour a l accueil
      </Link>
    </div>
  </div>
)
