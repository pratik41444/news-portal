import { Link } from 'react-router-dom'
import type { Article, Category } from '../types/news'
import { formatDate } from '../utils/format'

interface SidebarProps {
  trending: Article[]
}

const categoryList: { label: string; value: Category }[] = [
  { label: 'World', value: 'world' },
  { label: 'Business', value: 'business' },
  { label: 'Technology', value: 'technology' },
  { label: 'Science', value: 'science' },
  { label: 'Health', value: 'health' },
  { label: 'Culture', value: 'culture' },
  { label: 'Sports', value: 'sports' },
  { label: 'Travel', value: 'travel' },
  { label: 'Opinion', value: 'opinion' },
]

export function Sidebar({ trending }: SidebarProps) {
  return (
    <aside className="flex flex-col gap-6">
      <div className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-soft backdrop-blur dark:bg-ink-800/70 dark:border-ink-700">
        <div className="flex items-center justify-between">
          <p className="eyebrow">Trending</p>
          <span className="rounded-full bg-ink-900 text-white px-3 py-1 text-xs font-semibold">Live</span>
        </div>
        <ul className="mt-4 space-y-4">
          {trending.map((item, idx) => (
            <li key={item.id} className="group">
              <Link to={`/article/${item.id}`} className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/5 font-semibold text-ink-700">
                  {idx + 1}
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-ink-900 group-hover:text-ink-700">
                    {item.title}
                  </p>
                  <p className="text-xs text-ink-500">
                    {item.source} · {formatDate(item.publishedAt)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-white/60 bg-gradient-to-br from-ink-900 via-ink-800 to-black p-6 text-white shadow-card dark:border-ink-700">
        <p className="eyebrow text-white/70">Categories</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {categoryList.map((cat) => (
            <Link
              to={`/category/${cat.value}`}
              key={cat.value}
              className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold transition hover:bg-white/20"
            >
              <span>{cat.label}</span>
              <span className="text-white/60">→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur dark:bg-ink-800/70 dark:border-ink-700">
        <p className="eyebrow">Featured Newsletter</p>
        <h3 className="mt-2 font-serif text-xl text-ink-900">The Brief</h3>
        <p className="mt-2 text-ink-700">
          Curated intelligence, sent daily. No noise—just the stories and signals that matter.
        </p>
        <button className="mt-4 w-full rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5">
          Subscribe free
        </button>
      </div>
    </aside>
  )
}
