'use client'

import { ArrowRight, Search } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { programs } from '@/lib/site-data'

export function ServiceFinder() {
  const [query, setQuery] = useState('')
  const inputId = useId()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return programs.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.audience.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.includes(q)),
    )
  }, [query])

  return (
    <div className="rounded-xl bg-card p-5 text-card-foreground shadow-2xl ring-1 ring-border md:p-6">
      <label htmlFor={inputId} className="font-display text-lg font-bold">
        How can DOST help you today?
      </label>
      <div className="mt-3 flex items-center gap-2 rounded-lg border-2 border-input bg-background px-3 focus-within:border-primary">
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          autoComplete="off"
        />
      </div>

      <div aria-live="polite">
        {query.trim() !== '' && (
          <ul className="mt-4 flex flex-col divide-y rounded-lg border">
            {results.length === 0 ? (
              <li className="p-3 text-sm text-muted-foreground">
                No matching service. Contact us through the{' '}
                <a href="#contact" className="font-medium text-primary underline underline-offset-2">
                  public assistance desk
                </a>
                .
              </li>
            ) : (
              results.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#program-${p.id}`}
                    className="group flex items-center justify-between gap-3 p-3 transition-colors hover:bg-accent"
                  >
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold">{p.title}</span>
                      <span className="text-xs text-muted-foreground">For {p.audience.toLowerCase()}</span>
                    </span>
                    <ArrowRight
                      className="size-4 text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  )
}
