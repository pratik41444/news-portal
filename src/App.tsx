import { Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { MainLayout } from './layouts/MainLayout'
import { LoaderSkeleton } from './components/LoaderSkeleton'
import { newsService } from './services/newsService'
import type { Article } from './types/news'

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })))
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })),
)
const ArticlePage = lazy(() => import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage })))
const SearchPage = lazy(() => import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const BookmarksPage = lazy(() =>
  import('./pages/BookmarksPage').then((m) => ({ default: m.BookmarksPage })),
)

function App() {
  const [breaking, setBreaking] = useState<Article[]>([])

  useEffect(() => {
    newsService.fetchTopHeadlines().then(setBreaking)
  }, [])

  return (
    <HelmetProvider>
      <Helmet>
        <title>Pulse Newsroom · Premium, design-first journalism</title>
        <meta
          name="description"
          content="A modern news experience with premium storytelling, elegant typography, and seamless performance."
        />
      </Helmet>
      <BrowserRouter>
        <MainLayout breaking={breaking.map((item) => item.title)}>
          <Suspense fallback={<LoaderSkeleton rows={5} />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  )
}

export default App
