import { ArrowRightIcon, PlayCircleIcon } from '@heroicons/react/24/solid'
import { Link } from 'react-router-dom'
import type { Article } from '../types/news'
import { formatDate } from '../utils/format'
import { BookmarkButton } from './BookmarkButton'

interface HeroHeadlineProps {
  article: Article
}

export function HeroHeadline({ article }: HeroHeadlineProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-white/80 via-white/70 to-white/90 shadow-glass backdrop-blur-2xl dark:from-ink-900/80 dark:via-ink-900/70 dark:to-ink-900/80">
      <div className="absolute inset-0">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover opacity-80 blur-[1px] saturate-[1.05]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/80 via-ink-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      <div className="relative grid min-h-[70vh] items-center gap-8 px-6 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-10">
        <div className="space-y-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
            Exclusive
            <span className="h-2 w-2 rounded-full bg-gold" />
            {article.category}
          </span>
          <h1 className="font-serif text-4xl leading-tight md:text-5xl">{article.title}</h1>
          <p className="max-w-2xl text-lg text-white/85 md:text-xl">{article.summary}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
            <span>{article.author}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span>{article.source}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span>{formatDate(article.publishedAt)}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span>{article.readTime}</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
            {article.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/10 px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/article/${article.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-900 shadow-card transition hover:-translate-y-0.5 hover:shadow-glass"
            >
              Read the analysis
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href="#latest"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              Latest stories
              <PlayCircleIcon className="h-5 w-5" />
            </a>
            <BookmarkButton article={article} variant="ghost" />
          </div>
        </div>

        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/40 bg-white/5 p-4 backdrop-blur-xl shadow-glass">
          <div className="relative h-full overflow-hidden rounded-xl">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover transition duration-700 hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 text-sm text-white/90">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                <PlayCircleIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Immersive audio</p>
                <p className="text-xs text-white/80">Listen on the go</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
