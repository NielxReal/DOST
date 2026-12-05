import Image from 'next/image'
import { ServiceFinder } from './service-finder'

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink pt-[101px] text-ink-foreground"
    >
      <Image
        src="/images/dost-office.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[center_30%] opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-ink/60 md:bg-transparent md:bg-[linear-gradient(90deg,var(--ink)_35%,transparent)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold-foreground">
            Department of science and technlogy site
          </p>
          <h1 id="hero-title" className="text-4xl font-extrabold leading-tight text-balance md:text-6xl">
            Science for the People.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-ink-foreground">
            Explore DOST scholarships, research grants, weather advisories, and innovation programs built to empower
            Filipinos and local communities.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#programs"
              className="rounded-md bg-gold px-5 py-3 text-sm font-bold text-gold-foreground transition-opacity hover:opacity-90"
            >
              Explore programs
            </a>
            <a
              href="#about"
              className="rounded-md px-5 py-3 text-sm font-semibold text-ink-foreground ring-1 ring-ink-foreground/40 transition-colors hover:bg-ink-foreground/10"
            >
              About DOST
            </a>
          </div>
        </div>

        <ServiceFinder />
      </div>
    </section>
  )
}
