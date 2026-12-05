'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
})

export function GovBar() {
  const [now, setNow] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setNow(formatter.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-[rgba(5,26,54,0.55)] text-ink-foreground">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-xs md:px-6">
        <div className="flex items-center gap-4">
          <a
            href="https://www.gov.ph"
            target="_blank"
            rel="noreferrer"
            className="font-display font-bold tracking-wider hover:text-gold"
          >
            GOVPH
          </a>
          <span className="hidden text-ink-foreground/70 sm:inline">Republic of the Philippines</span>
        </div>
        <p className="tabular-nums text-ink-foreground/80" aria-live="off">
          <span className="sr-only">Philippine Standard Time: </span>
          <time suppressHydrationWarning>{now ?? '\u00A0'}</time>
        </p>
      </div>
    </div>
  )
}
