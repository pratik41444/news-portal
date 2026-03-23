export function LoaderSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="h-24 w-full animate-pulse rounded-2xl bg-gradient-to-r from-ink-100 via-ink-50 to-ink-100"
        />
      ))}
    </div>
  )
}
