'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navLinks } from '@/lib/site-data'
import { Logo } from './logo'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header>
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 border-t border-ink-foreground/10 px-4 md:px-6">
        <Logo inverted />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink-foreground/85 transition-colors hover:bg-ink-foreground/15 hover:text-ink-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 lg:inline-flex"
        >
          Hotlines
        </a>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-ink-foreground/30 bg-ink-foreground/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink-foreground/15 bg-ink/60 lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 font-medium text-ink-foreground hover:bg-ink-foreground/15"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
