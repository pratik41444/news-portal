import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { BookmarkButton } from '../components/BookmarkButton'
import { LoaderSkeleton } from '../components/LoaderSkeleton'
import { ErrorState } from '../components/ErrorState'
import { newsService } from '../services/newsService'
import type { Article } from '../types/news'
import { formatDate } from '../utils/format'
import { NewsCard } from '../components/NewsCard'

export function ArticlePage() {
  const { id } = useParams<{ id: string }>()
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [related, setRelated] = useState<Article[]>([])

  const load = async () => {
    if (!id) return
    try {
      setLoading(true)
      setError('')
      const result = await newsService.fetchById(id)
      if (!result) {
        setError('Story not found.')
      }
      setArticle(result)
    } catch (error) {
      console.error('Failed to load article', error)
      setError('Could not load the story.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    const loadRelated = async () => {
      if (!article) return
      const items = await newsService.fetchByCategory(article.category)
      setRelated(items.filter((item) => item.id !== article.id).slice(0, 3))
    }
    loadRelated()
  }, [article])

  if (loading) return <LoaderSkeleton rows={5} />
  if (error) return <ErrorState message={error} onRetry={load} />
  if (!article) return null

  return (
    <article className="space-y-10 md:space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-white/90 via-white/80 to-white/95 shadow-glass backdrop-blur-2xl dark:border-ink-800 dark:from-ink-900/85 dark:via-ink-900/80 dark:to-ink-900/85">
        <div className="absolute inset-0">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover opacity-80"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
        <div className="relative grid gap-6 px-6 py-10 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-14">
          <div className="space-y-4 text-white">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
              <span className="pill bg-white/10 text-white">{article.category}</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>{formatDate(article.publishedAt)}</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-serif text-4xl leading-tight md:text-5xl">{article.title}</h1>
            <p className="max-w-2xl text-lg text-white/85">{article.summary}</p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
              <span>{article.author}</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>{article.source}</span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <BookmarkButton article={article} />
              <div className="flex items-center gap-2">
                {shareLinks(article).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white/20"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-full overflow-hidden rounded-2xl border border-white/40 bg-white/5 p-4 shadow-glass backdrop-blur-xl">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="prose prose-lg max-w-none rounded-3xl border border-white/70 bg-white/90 p-6 font-serif text-ink-900 shadow-soft backdrop-blur dark:border-ink-800 dark:bg-ink-900/80 md:p-8 md:prose-xl">
          <p>{article.content}</p>
          <p>
            A premium experience demands clarity and restraint. We prioritize legibility, graceful whitespace, and tactile
            interactions to ensure readers stay immersed in the story.
          </p>
        </div>

        <div className="space-y-4 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-soft backdrop-blur dark:border-ink-800 dark:bg-ink-900/80">
          <p className="eyebrow">Share</p>
          <div className="flex flex-wrap gap-3">
            {shareLinks(article).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="pill bg-ink-900 text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="rounded-2xl bg-ink-900/5 p-4 text-sm text-ink-700 dark:bg-ink-800/80 dark:text-ink-100">
            Know someone who should see this? Share it directly or bookmark for later.
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-4">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Related</p>
              <h2 className="rich-heading">You might also like</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <NewsCard key={item.id} article={item} compact />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

function shareLinks(article: Article) {
  const isBrowser = typeof window !== 'undefined'
  const url = isBrowser ? window.location.href : `https://example.com/article/${article.id}`
  const text = encodeURIComponent(article.title)
  const encodedUrl = encodeURIComponent(url)

  return [
    { label: 'Twitter', href: `https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
  ]
}
