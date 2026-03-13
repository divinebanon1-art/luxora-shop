import { adminMetrics, adminOrders } from '../data/admin'
import { products } from '../data/products'
import { translateCategory } from '../utils/i18n'

export const AdminPage = () => (
  <div className="grid gap-6 pb-10 lg:grid-cols-[260px,1fr]">
    <aside className="rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft">
      <p className="text-xs uppercase tracking-[0.24em] text-black/40">Admin</p>
      <div className="mt-6 space-y-3 text-sm">
        <div className="rounded-2xl bg-mist px-4 py-3 text-ink">Vue d ensemble</div>
        <div className="rounded-2xl px-4 py-3 text-black/55">Produits</div>
        <div className="rounded-2xl px-4 py-3 text-black/55">Commandes</div>
        <div className="rounded-2xl px-4 py-3 text-black/55">Clients</div>
      </div>
    </aside>
    <div className="space-y-6">
      <section className="rounded-[2.5rem] bg-[#faf7f2] p-6 shadow-soft">
        <p className="text-xs uppercase tracking-[0.24em] text-black/40">Dashboard</p>
        <h1 className="mt-3 font-display text-5xl text-ink">Vue rapide des performances</h1>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((metric) => (
          <article className="rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft" key={metric.label}>
            <p className="text-sm text-black/45">{metric.label}</p>
            <p className="mt-3 font-display text-4xl text-ink">{metric.value}</p>
            <p className="mt-2 text-sm text-emerald-600">{metric.delta}</p>
          </article>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-ink">Produits</h2>
            <span className="text-sm text-black/45">{products.length} SKUs</span>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-black/40">
                <tr>
                  <th className="pb-3 font-medium">Nom</th>
                  <th className="pb-3 font-medium">Categorie</th>
                  <th className="pb-3 font-medium">Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 6).map((product) => (
                  <tr className="border-t border-black/6" key={product.id}>
                    <td className="py-3">{product.name}</td>
                    <td className="py-3 text-black/55">{translateCategory(product.category)}</td>
                    <td className="py-3 text-black/55">{product.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-[2rem] border border-black/8 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-ink">Commandes</h2>
            <span className="text-sm text-black/45">Derniere activite</span>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-black/40">
                <tr>
                  <th className="pb-3 font-medium">Commande</th>
                  <th className="pb-3 font-medium">Client</th>
                  <th className="pb-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {adminOrders.map((order) => (
                  <tr className="border-t border-black/6" key={order.id}>
                    <td className="py-3">{order.id}</td>
                    <td className="py-3 text-black/55">{order.customer}</td>
                    <td className="py-3 text-black/55">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  </div>
)
