import { useNewsStore } from '../store/useNewsStore'
import { NewsCard } from '../components/NewsCard'

export function BookmarksPage() {
  const { bookmarks } = useNewsStore()

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Saved</p>
        <h2 className="rich-heading">Bookmarks</h2>
        <p className="text-ink-600">Stories you saved to revisit.</p>
      </div>
      {bookmarks.length === 0 ? (
        <p className="text-ink-600">No bookmarks yet. Save stories to see them here.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {bookmarks.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
