interface ErrorStateProps {
  message: string
  actionLabel?: string
  onRetry?: () => void
}

export function ErrorState({ message, actionLabel = 'Retry', onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-4 text-red-700 shadow-soft">
      <p className="font-semibold">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 inline-flex rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-card"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
