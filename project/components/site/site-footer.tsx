import { navLinks } from '@/lib/site-data'
import { Logo } from './logo'

const govLinks = [
  { label: 'Office of the President', href: 'https://op-proper.gov.ph' },
  { label: 'Senate of the Philippines', href: 'https://legacy.senate.gov.ph' },
  { label: 'House of Representatives', href: 'https://www.congress.gov.ph' },
  { label: 'Supreme Court', href: 'https://sc.judiciary.gov.ph' },
  { label: 'Official Gazette', href: 'https://www.officialgazette.gov.ph' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-md text-sm leading-relaxed text-ink-foreground/75">
            All content is in the public domain unless otherwise stated. Science, technology, and innovation for every
            Filipino.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold">This site</p>
          <ul className="mt-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ink-foreground/80 hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Government links">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold">Government links</p>
          <ul className="mt-4 flex flex-col gap-2">
            {govLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-ink-foreground/80 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ink-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-ink-foreground/60 md:flex-row md:items-center md:justify-between md:px-6">
          <p>Republic of the Philippines · Department of Science and Technology</p>
          <p>GROUP 9</p>
        </div>
      </div>
    </footer>
  )
}
