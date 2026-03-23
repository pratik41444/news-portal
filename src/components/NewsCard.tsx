import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import type { Article } from '../types/news'
import { formatDate } from '../utils/format'
import { BookmarkButton } from './BookmarkButton'

interface NewsCardProps {
  article: Article
  compact?: boolean
}

export function NewsCard({ article, compact = false }: NewsCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-soft backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:shadow-card dark:border-ink-800 dark:bg-ink-800/80">
      <div className={clsx('relative overflow-hidden', compact ? 'h-40' : 'h-56')}>
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-800 shadow-card dark:bg-ink-900/80 dark:text-ink-50">
          <span className="h-2 w-2 rounded-full bg-gold" />
          {article.category}
        </span>
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          <span>{formatDate(article.publishedAt)}</span>
          <span className="h-1 w-1 rounded-full bg-white/60" />
          <span>{article.readTime}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-300">
          <span className="font-semibold text-ink-700 dark:text-ink-100">{article.source}</span>
          <span className="h-1 w-1 rounded-full bg-ink-300" />
          <span>{article.author}</span>
        </div>
        <Link
          to={`/article/${article.id}`}
          className="font-serif text-xl leading-tight text-ink-900 transition group-hover:text-ink-700 dark:text-white dark:group-hover:text-ink-200"
        >
          {article.title}
        </Link>
        {!compact && <p className="text-ink-700 line-clamp-3 dark:text-ink-200">{article.summary}</p>}
        <div className="mt-auto flex items-center justify-between">
          <Link
            to={`/article/${article.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 transition hover:text-ink-600 dark:text-ink-100 dark:hover:text-white"
          >
            Read more
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <BookmarkButton article={article} variant="ghost" />
        </div>
      </div>
    </article>
  )
}
