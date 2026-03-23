import { BookmarkIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import type { Article } from '../types/news'
import { useNewsStore } from '../store/useNewsStore'

interface BookmarkButtonProps {
  article: Article
  variant?: 'solid' | 'ghost'
}

export function BookmarkButton({ article, variant = 'solid' }: BookmarkButtonProps) {
  const { addBookmark, removeBookmark, isBookmarked } = useNewsStore()
  const saved = isBookmarked(article.id)

  const toggle = () => {
    if (saved) removeBookmark(article.id)
    else addBookmark(article)
  }

  return (
    <button
      onClick={toggle}
      className={clsx(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition',
        variant === 'solid'
          ? 'bg-white/80 text-ink-900 shadow-soft hover:shadow-card'
          : 'bg-ink-900/5 text-ink-800 hover:bg-ink-900/10',
      )}
    >
      <BookmarkIcon className={clsx('h-4 w-4', saved ? 'text-indigo-500' : 'text-ink-600')} />
      {saved ? 'Saved' : 'Save for later'}
    </button>
  )}
