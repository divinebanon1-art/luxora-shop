import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export const AuthPage = () => (
  <div className="grid gap-6 pb-10 lg:grid-cols-2">
    <section className="rounded-[2.5rem] bg-[linear-gradient(135deg,#111111,#756b5f)] p-8 text-white shadow-card sm:p-10">
      <p className="text-xs uppercase tracking-[0.28em] text-white/55">Espace membre</p>
      <h1 className="mt-4 font-display text-5xl">Acces premium, version simplifiee.</h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
        Cette V1 inclut une interface soignee pour la connexion et la creation de compte, sans backend.
      </p>
    </section>
    <section className="grid gap-6 sm:grid-cols-2">
      <form className="rounded-[2rem] border border-black/8 bg-white p-6 shadow-soft">
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Connexion</p>
        <div className="mt-5 space-y-4">
          <Input placeholder="Email" type="email" />
          <Input placeholder="Mot de passe" type="password" />
          <Button fullWidth type="button">
            Se connecter
          </Button>
        </div>
      </form>
      <form className="rounded-[2rem] border border-black/8 bg-white p-6 shadow-soft">
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Creer un compte</p>
        <div className="mt-5 space-y-4">
          <Input placeholder="Nom complet" />
          <Input placeholder="Email" type="email" />
          <Input placeholder="Mot de passe" type="password" />
          <Button fullWidth type="button" variant="secondary">
            Rejoindre LUXORA
          </Button>
        </div>
      </form>
    </section>
  </div>
)
