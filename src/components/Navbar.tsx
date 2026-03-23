import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  MoonIcon,
  SunIcon,
  BookmarkIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { useNewsStore } from '../store/useNewsStore'
import type { Category } from '../types/news'

const categories: { label: string; value: Category }[] = [
  { label: 'Top', value: 'all' },
  { label: 'World', value: 'world' },
  { label: 'Business', value: 'business' },
  { label: 'Tech', value: 'technology' },
  { label: 'Science', value: 'science' },
  { label: 'Health', value: 'health' },
  { label: 'Culture', value: 'culture' },
  { label: 'Sports', value: 'sports' },
  { label: 'Travel', value: 'travel' },
]

export function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { category, setCategory, query, setQuery, theme, toggleTheme, bookmarks } =
    useNewsStore()
  const [input, setInput] = useState(query)
  const [menuOpen, setMenuOpen] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setQuery(input)
    navigate('/search')
    setMenuOpen(false)
  }

  const handleCategory = (value: Category) => {
    setCategory(value)
    navigate(value === 'all' ? '/' : `/category/${value}`)
    setMenuOpen(false)
  }

  const isSearchRoute = location.pathname === '/search'

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl shadow-soft transition-colors dark:border-ink-800 dark:bg-ink-900/85">
      <div className="section-shell flex items-center gap-3 py-4">
        <button
          className="flex items-center gap-3 rounded-full bg-ink-900 px-3 py-2 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-glass"
          onClick={() => navigate('/')}
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 via-blue-500 to-ink-900 font-serif text-lg">
            N
          </span>
          <div className="text-left leading-tight">
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/70">Pulse</p>
            <p className="text-base">Newsroom</p>
          </div>
        </button>

        <nav className="hidden flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap rounded-full bg-white/80 px-2 py-2 text-sm font-medium text-ink-600 shadow-inner md:flex dark:bg-ink-800/80 dark:text-ink-200">
          {categories.map((item) => (
            <button
              key={item.value}
              onClick={() => handleCategory(item.value)}
              className={clsx(
                'rounded-full px-3 py-2 transition hover:bg-ink-900/10 dark:hover:bg-ink-700',
                category === item.value && 'bg-ink-900 text-white shadow-card dark:bg-ink-700',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <form
          onSubmit={onSubmit}
          className="hidden flex-1 items-center gap-3 rounded-full bg-white/70 px-3 py-2 text-sm shadow-soft border border-white/60 md:flex dark:bg-ink-800/80 dark:border-ink-700"
        >
          <MagnifyingGlassIcon className="h-5 w-5 text-ink-500" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search premium reporting..."
            className="w-full bg-transparent text-ink-900 placeholder:text-ink-400 focus:outline-none dark:text-white dark:placeholder:text-ink-300"
          />
          <button
            type="submit"
            className="hidden rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:shadow-card md:inline-flex"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink-700 shadow-soft transition hover:shadow-card dark:bg-ink-800 dark:text-ink-100"
            title="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => navigate('/bookmarks')}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink-700 shadow-soft transition hover:shadow-card dark:bg-ink-800 dark:text-ink-100"
            title="Saved"
          >
            <BookmarkIcon className="h-5 w-5" />
            {bookmarks.length > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1 text-[10px] font-bold text-white">
                {bookmarks.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink-700 shadow-soft transition hover:shadow-card md:hidden dark:bg-ink-800 dark:text-ink-100"
            title="Menu"
          >
            {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className="section-shell pb-2 md:hidden">
        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/80 px-3 py-2 text-sm shadow-soft dark:border-ink-800 dark:bg-ink-800/80"
        >
          <MagnifyingGlassIcon className="h-5 w-5 text-ink-500" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search premium reporting..."
            className="w-full bg-transparent text-ink-900 placeholder:text-ink-400 focus:outline-none dark:text-white dark:placeholder:text-ink-300"
          />
        </form>
      </div>

      <div className="section-shell pb-3 md:hidden">
        <div className="scroll-row rounded-2xl border border-white/60 bg-white/80 px-2 py-2 shadow-inner dark:border-ink-800 dark:bg-ink-800/80">
          {categories.map((item) => (
            <button
              key={item.value}
              onClick={() => handleCategory(item.value)}
              className={clsx(
                'rounded-full px-3 py-2 text-sm font-semibold transition hover:bg-ink-900/10 dark:hover:bg-ink-700',
                category === item.value && 'bg-ink-900 text-white shadow-card dark:bg-ink-700',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {menuOpen && (
        <div className="section-shell pb-4 md:hidden">
          <div className="space-y-3 rounded-3xl border border-white/60 bg-white/90 p-4 shadow-glass backdrop-blur-xl dark:border-ink-800 dark:bg-ink-900">
            <p className="eyebrow">Navigate</p>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleCategory(item.value)}
                  className={clsx(
                    'rounded-2xl px-3 py-2 text-left text-sm font-semibold text-ink-700 transition hover:bg-ink-900/5 dark:text-ink-100 dark:hover:bg-ink-800',
                    category === item.value && 'bg-ink-900 text-white shadow-card dark:bg-ink-700',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {isSearchRoute && (
        <div className="section-shell pb-4 text-sm text-ink-500">
          <p className="eyebrow">Searching</p>
          <p className="text-ink-800 dark:text-ink-200">Results for “{input || query || 'all'}”</p>
        </div>
      )}
    </header>
  )
}
