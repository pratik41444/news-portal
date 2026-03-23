import { create } from 'zustand'
import type { Article, Category } from '../types/news'

export type ThemeMode = 'light' | 'dark'

interface NewsState {
  category: Category
  query: string
  bookmarks: Article[]
  theme: ThemeMode
  setCategory: (category: Category) => void
  setQuery: (query: string) => void
  toggleTheme: () => void
  addBookmark: (article: Article) => void
  removeBookmark: (id: string) => void
  isBookmarked: (id: string) => boolean
}

const persistKey = 'news-portal:state'

const getPersistedState = (): Partial<NewsState> => {
  if (typeof localStorage === 'undefined') return {}
  try {
    const raw = localStorage.getItem(persistKey)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch (err) {
    console.warn('Failed to parse state', err)
    return {}
  }
}

const persist = (state: Partial<NewsState>) => {
  if (typeof localStorage === 'undefined') return
  const { category, bookmarks, theme, query } = state
  localStorage.setItem(
    persistKey,
    JSON.stringify({ category, bookmarks, theme, query }),
  )
}

export const useNewsStore = create<NewsState>((set, get) => ({
  category: 'all',
  query: '',
  bookmarks: [],
  theme: 'light',
  ...getPersistedState(),
  setCategory: (category) => {
    set({ category })
    const { bookmarks, theme, query } = get()
    persist({ category, bookmarks, theme, query })
  },
  setQuery: (query) => {
    set({ query })
    const { category, bookmarks, theme } = get()
    persist({ category, bookmarks, theme, query })
  },
  toggleTheme: () => {
    const next = get().theme === 'light' ? 'dark' : 'light'
    set({ theme: next })
    const { bookmarks, category, query } = get()
    persist({ category, bookmarks, theme: next, query })
  },
  addBookmark: (article) => {
    const exists = get().bookmarks.find((item) => item.id === article.id)
    if (exists) return
    const updated = [...get().bookmarks, article]
    set({ bookmarks: updated })
    const { category, theme, query } = get()
    persist({ category, bookmarks: updated, theme, query })
  },
  removeBookmark: (id) => {
    const updated = get().bookmarks.filter((item) => item.id !== id)
    set({ bookmarks: updated })
    const { category, theme, query } = get()
    persist({ category, bookmarks: updated, theme, query })
  },
  isBookmarked: (id) => get().bookmarks.some((article) => article.id === id),
}))
