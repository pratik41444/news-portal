import { ArrowRightIcon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'

interface BreakingTickerProps {
  items: string[]
}

export function BreakingTicker({ items }: BreakingTickerProps) {
  const looped = [...items, ...items]

  return (
    <div className="ticker-shell">
      <div className="ticker-edge ticker-edge-left" />
      <div className="ticker-edge ticker-edge-right" />
      <div className="section-shell ticker-inner">
        <span className="ticker-label">
          <span className="ticker-dot" />
          Live
        </span>
        <motion.div className="ticker-track" aria-label="Breaking news ticker">
          {looped.map((headline, idx) => (
            <span key={`${headline}-${idx}`} className="ticker-pill">
              <ArrowRightIcon className="ticker-icon" />
              {headline}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
