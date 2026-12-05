import { milestones } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

const pillars = [
  {
    title: 'Mandate',
    text: 'To provide central direction, leadership, and coordination of all scientific and technological activities, and to formulate policies and programs that support national development.',
  },
  {
    title: 'Vision',
    text: 'A science, technology, and innovation community that improves the quality of life of every Filipino and makes the country globally competitive.',
  },
  {
    title: 'Mission',
    text: 'To deliver relevant research, human resource development, and technology services that empower Filipinos and drive inclusive, sustainable growth.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-28 bg-muted">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="about-title"
            eyebrow="About DOST"
            title="The premier science agency of the Philippines"
            description="The Department of Science and Technology is the executive department responsible for coordinating science and technology projects and formulating policies for the country's S&T development."
          />

          <dl className="flex flex-col gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-xl bg-card p-6 ring-1 ring-border">
                <dt className="font-display text-sm font-bold uppercase tracking-widest text-primary">{p.title}</dt>
                <dd className="mt-2 leading-relaxed">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-bold">Our history</h3>
          <ol className="relative flex flex-col gap-8 border-l-2 border-primary/30 pl-8">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span
                  className="absolute top-1 -left-[2.6rem] size-4 rounded-full border-4 border-muted bg-primary"
                  aria-hidden="true"
                />
                <p className="font-display text-4xl font-extrabold text-primary">{m.year}</p>
                <p className="mt-1 text-lg font-bold">{m.title}</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            ))}
            <li className="relative">
              <span
                className="absolute top-1 -left-[2.6rem] size-4 rounded-full border-4 border-muted bg-gold"
                aria-hidden="true"
              />
              <p className="font-display text-4xl font-extrabold text-foreground">Today</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                DOST oversees councils, research institutes, and service institutes, with regional offices serving
                every part of the country.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
