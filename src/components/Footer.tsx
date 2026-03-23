export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/70 bg-white/80 backdrop-blur-xl dark:border-ink-800 dark:bg-ink-900/85">
      <div className="section-shell grid gap-6 py-10 text-sm text-ink-500 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-8 dark:text-ink-200">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-ink-900 dark:text-white">Pulse Newsroom</p>
          <p className="text-ink-600 dark:text-ink-200">
            Independent, design-forward journalism for the curious.
          </p>
          <p className="text-ink-500 dark:text-ink-300">
            Design inspired by modern premium web experiences such as Nike.com. This is an independent project and not affiliated with Nike.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <a className="pill bg-ink-900 text-white" href="#">
            About
          </a>
          <a className="pill bg-ink-900 text-white" href="#">
            Advertise
          </a>
          <a className="pill bg-ink-900 text-white" href="#">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  )
}
