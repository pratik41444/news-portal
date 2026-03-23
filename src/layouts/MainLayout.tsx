import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useNewsStore } from '../store/useNewsStore'
import { BreakingTicker } from '../components/BreakingTicker'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import clsx from 'clsx'

interface MainLayoutProps {
  children: ReactNode
  breaking: string[]
}

export function MainLayout({ children, breaking }: MainLayoutProps) {
  const { theme } = useNewsStore()

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      document.body.classList.add('bg-ink-900', 'text-white')
    } else {
      root.classList.remove('dark')
      document.body.classList.remove('bg-ink-900', 'text-white')
    }
  }, [theme])

  return (
    <div className={clsx('min-h-screen', theme === 'dark' && 'bg-ink-900 text-white')}>
      {breaking.length > 0 && <BreakingTicker items={breaking} />}
      <Navbar />
      <main className="section-shell py-10 md:py-14">{children}</main>
      <Footer />
    </div>
  )
}
