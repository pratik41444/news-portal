import { useEffect, useState } from 'react'
import { NewsCard } from '../components/NewsCard'
import { LoaderSkeleton } from '../components/LoaderSkeleton'
import { ErrorState } from '../components/ErrorState'
import { newsService } from '../services/newsService'
import type { Article } from '../types/news'
import { useNewsStore } from '../store/useNewsStore'

export function SearchPage() {
  const { query } = useNewsStore()
  const [results, setResults] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      if (!query) {
        setResults([])
        return
      }
      try {
        setLoading(true)
        setError('')
        const data = await newsService.search(query)
        setResults(data)
      } catch (error) {
        console.error('Search request failed', error)
        setError('Search failed. Please retry.')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [query])

  if (loading) return <LoaderSkeleton rows={3} />
  if (error) return <ErrorState message={error} />

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Search</p>
        <h2 className="rich-heading">Results for “{query || '—'}”</h2>
      </div>
      {results.length === 0 ? (
        <p className="text-ink-600">No matching stories yet. Try another term.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {results.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
