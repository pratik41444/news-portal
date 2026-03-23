import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl bg-white/80 p-10 text-center shadow-soft">
      <p className="eyebrow">404</p>
      <h1 className="font-serif text-4xl text-ink-900">We lost this page</h1>
      <p className="text-ink-600">The link may be broken or the story has been archived.</p>
      <Link
        to="/"
        className="rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5"
      >
        Go home
      </Link>
    </div>
  )
}
