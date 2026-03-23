import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HeroHeadline } from '../components/HeroHeadline'
import { NewsCard } from '../components/NewsCard'
import { Sidebar } from '../components/Sidebar'
import { LoaderSkeleton } from '../components/LoaderSkeleton'
import { ErrorState } from '../components/ErrorState'
import { newsService } from '../services/newsService'
import type { Article, Category } from '../types/news'
import { useNewsStore } from '../store/useNewsStore'

export function HomePage() {
  const [headlines, setHeadlines] = useState<Article[]>([])
  const [trending, setTrending] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const { setCategory } = useNewsStore()
  const navigate = useNavigate()

  const load = async () => {
    try {
      setLoading(true)
      setError('')
      const [top, trend] = await Promise.all([
        newsService.fetchTopHeadlines(),
        newsService.fetchTrending(),
      ])
      setHeadlines(top)
      setTrending(trend)
    } catch (error) {
      console.error('Failed to load homepage stories', error)
      setError('Unable to load stories. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const hero = headlines[0]
  const latest = useMemo(() => headlines.slice(1), [headlines])
  const visibleArticles = latest.slice(0, visibleCount)

  const handleLoadMore = () => {
    setVisibleCount((count) => Math.min(count + 4, latest.length))
  }

  const handleCategory = (value: Category) => {
    setCategory(value)
    navigate(value === 'all' ? '/' : `/category/${value}`)
  }

  if (loading) return <LoaderSkeleton rows={4} />
  if (error) return <ErrorState message={error} onRetry={load} />
  if (!headlines.length) return <p className="text-ink-600">No stories yet.</p>

  return (
    <div className="space-y-12 md:space-y-14">
      {hero && <HeroHeadline article={hero} />}

      <section className="space-y-4" id="latest">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Latest</p>
            <h2 className="rich-heading">Featured coverage</h2>
          </div>
          <div className="hidden gap-2 md:flex">
            {['all', 'world', 'business', 'technology', 'sports', 'culture'].map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat as Category)}
                className="rounded-full border border-white/60 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-700 transition hover:-translate-y-0.5 hover:shadow-card dark:border-ink-800 dark:bg-ink-800 dark:text-ink-100"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="grid gap-6 md:grid-cols-2">
            {visibleArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
            {visibleArticles.length === 0 && <p className="text-ink-600">No stories yet.</p>}
          </div>
          <Sidebar trending={trending} />
        </div>

        {visibleCount < latest.length && (
          <div className="flex justify-center">
            <button
              onClick={handleLoadMore}
              className="pill bg-ink-900 text-white"
            >
              Load more
            </button>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Trending now</p>
            <h2 className="rich-heading">Stories everyone reads</h2>
          </div>
        </div>
        <div className="scroll-row">
          {trending.map((article) => (
            <div key={article.id} className="w-80 flex-shrink-0">
              <NewsCard article={article} compact />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/70 bg-gradient-to-br from-ink-900 via-ink-800 to-midnight p-6 text-white shadow-glass backdrop-blur md:grid-cols-[1.4fr_1fr] md:p-10">
        <div className="space-y-4">
          <p className="eyebrow text-white/70">Newsletter</p>
          <h2 className="font-serif text-3xl md:text-4xl">Stay ahead with The Brief</h2>
          <p className="text-white/80">Curated intelligence delivered with restraint—no noise, just the stories that matter.</p>
          <ul className="grid gap-2 text-sm text-white/75 md:grid-cols-2">
            <li className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold" /> Daily at 7am</li>
            <li className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold" /> Zero spam</li>
            <li className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold" /> Exclusive analysis</li>
            <li className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold" /> Early access features</li>
          </ul>
        </div>
        <form className="space-y-3 rounded-2xl bg-white/10 p-4 shadow-inner backdrop-blur">
          <label className="text-sm text-white/80" htmlFor="newsletter-email">Email</label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/30 bg-white/15 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-gold"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-white px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink-900 shadow-card transition hover:-translate-y-0.5 hover:shadow-glass"
          >
            Subscribe free
          </button>
          <p className="text-xs text-white/60">We respect your inbox. Unsubscribe anytime.</p>
        </form>
      </section>
    </div>
  )
}
