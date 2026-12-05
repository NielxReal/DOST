import Image from 'next/image'
import { newsItems } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

export function News() {
  const [featured, ...rest] = newsItems

  return (
    <section id="news" aria-labelledby="news-title" className="scroll-mt-28 bg-muted">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 md:px-6">
        <SectionHeading
          id="news-title"
          eyebrow="News & Announcements"
          title="Latest from the Department"
        />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <article className="group flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                {featured.category} <span className="text-muted-foreground">· {featured.date}</span>
              </p>
              <h3 className="text-2xl font-bold text-balance">{featured.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            </div>
          </article>

          <div className="flex flex-col gap-6">
            {rest.map((item) => (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border sm:flex-row lg:flex-col xl:flex-row"
              >
                <div className="relative aspect-[16/9] shrink-0 overflow-hidden sm:aspect-auto sm:w-48 lg:aspect-[16/9] lg:w-full xl:aspect-auto xl:w-44">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {item.category} <span className="text-muted-foreground">· {item.date}</span>
                  </p>
                  <h3 className="text-lg font-bold leading-snug text-balance">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
