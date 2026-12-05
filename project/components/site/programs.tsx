import { Building2, FlaskConical, GraduationCap, HandHeart, Microscope, Plane } from 'lucide-react'
import { programs } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

const icons = {
  scholarships: GraduationCap,
  setup: Building2,
  gia: Microscope,
  balik: Plane,
  cest: HandHeart,
  testing: FlaskConical,
} as const

export function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="scroll-mt-28 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 md:px-6">
        <SectionHeading
          id="programs-title"
          eyebrow="Programs & Services"
          title="Serving students, businesses, researchers, and communities"
          description="DOST programs turn science into practical help for Filipinos — whether you are applying for a scholarship or upgrading a family business."
        />

        <ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => {
            const Icon = icons[program.id as keyof typeof icons]
            return (
              <li key={program.id} id={`program-${program.id}`} className="scroll-mt-32 bg-card">
                <article className="flex h-full flex-col gap-4 p-6 transition-colors hover:bg-muted">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border px-2.5 py-1 text-xs font-medium text-muted-foreground">
                      {program.audience}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold">{program.title}</h3>
                    <p className="text-sm font-medium text-primary">{program.short}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{program.description}</p>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
