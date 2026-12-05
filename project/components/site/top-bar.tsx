'use client'

import { useEffect, useState, type ReactNode } from 'react'

const TOP_BAR_HEIGHT = 101

export function TopBar({ children }: { children: ReactNode }) {
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    const update = () => {
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0
      setPastHero(window.scrollY + TOP_BAR_HEIGHT >= heroBottom)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      data-past-hero={pastHero}
      className="group/topbar sticky top-0 z-40 -mb-[101px] border-b border-ink-foreground/25 bg-ink/30 text-ink-foreground shadow-[inset_0_1px_0_0_var(--glass-highlight),0_8px_32px_-12px_var(--glass-shadow)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 data-[past-hero=true]:bg-ink/75"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--glass-highlight),transparent_60%)]"
      />
      <div className="relative">{children}</div>
    </div>
  )
}
