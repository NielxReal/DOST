'use client'

import { useState } from 'react'
import { agencyGroups } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

export function Agencies() {
  const [activeId, setActiveId] = useState(agencyGroups[0].id)
  const active = agencyGroups.find((g) => g.id === activeId) ?? agencyGroups[0]

  return (
    <section id="agencies" aria-labelledby="agencies-title" className="scroll-mt-28 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 md:px-6">
        <SectionHeading
          id="agencies-title"
          eyebrow="The DOST Family"
          title="Attached agencies and councils"
          description="Specialized institutions under the Department carry out research, deliver public services, and advise the government on science."
        />

        <div role="tablist" aria-label="Agency groups" className="flex gap-2 overflow-x-auto pb-1">
          {agencyGroups.map((group) => {
            const selected = group.id === activeId
            return (
              <button
                key={group.id}
                id={`tab-${group.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${group.id}`}
                onClick={() => setActiveId(group.id)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  selected
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent',
                )}
              >
                {group.label}
                <span className={cn('ml-2 text-xs', selected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
                  {group.agencies.length}
                </span>
              </button>
            )
          })}
        </div>

        <div id={`panel-${active.id}`} role="tabpanel" aria-labelledby={`tab-${active.id}`}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {active.agencies.map((agency) => (
              <li
                key={agency.acronym}
                className="flex flex-col gap-3 rounded-xl border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                <p className="font-display text-2xl font-extrabold tracking-tight text-primary">
                  DOST-{agency.acronym}
                </p>
                <p className="text-sm font-semibold leading-snug">{agency.name}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{agency.focus}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
