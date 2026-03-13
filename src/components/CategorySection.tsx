import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { topCategories } from '../data/products'
import { translateCategory } from '../utils/i18n'

export const CategorySection = () => (
  <section className="grid gap-5 lg:grid-cols-3">
    {topCategories.map((category, index) => (
      <Link
        className="group rounded-[2rem] border border-black/8 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1"
        key={category.category}
        to={`/catalog?category=${encodeURIComponent(category.category)}`}
      >
        <div
          className="h-56 rounded-[1.5rem]"
          style={{
            background:
              index === 0
                ? 'linear-gradient(135deg, #f3eee6, #d4c0ad)'
                : index === 1
                  ? 'linear-gradient(135deg, #d7d0c9, #73716b)'
                  : 'linear-gradient(135deg, #f7f3ed, #c4b6a6)',
          }}
        />
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-black/40">{translateCategory(category.category)}</p>
            <h3 className="mt-3 font-display text-3xl text-ink">{category.title}</h3>
            <p className="mt-3 text-sm leading-7 text-black/60">{category.copy}</p>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 text-black/50 transition group-hover:text-ink" />
        </div>
      </Link>
    ))}
  </section>
)
