import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { NewsCard } from '../components/NewsCard'
import { LoaderSkeleton } from '../components/LoaderSkeleton'
import { ErrorState } from '../components/ErrorState'
import { newsService } from '../services/newsService'
import type { Article, Category } from '../types/news'
import { useNewsStore } from '../store/useNewsStore'

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: Category }>()
  const selected = categoryId ?? 'all'
  const { setCategory } = useNewsStore()
  const [items, setItems] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setLoading(true)
      setError('')
      setCategory(selected)
      const data = await newsService.fetchByCategory(selected as Category)
      setItems(data)
    } catch (error) {
      console.error('Failed to load category stories', error)
      setError('Could not load this category right now.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  if (loading) return <LoaderSkeleton rows={4} />
  if (error) return <ErrorState message={error} onRetry={load} />

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Category</p>
        <h2 className="rich-heading capitalize">{selected}</h2>
      </div>
      {items.length === 0 ? (
        <p className="text-ink-600">No stories yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
