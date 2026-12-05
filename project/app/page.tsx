import { About } from '@/components/site/about'
import { Agencies } from '@/components/site/agencies'
import { Contact } from '@/components/site/contact'
import { GovBar } from '@/components/site/gov-bar'
import { Hero } from '@/components/site/hero'
import { News } from '@/components/site/news'
import { Programs } from '@/components/site/programs'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { TopBar } from '@/components/site/top-bar'

export default function Page() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-gold-foreground"
      >
        Skip to main content
      </a>
      <TopBar>
        <GovBar />
        <SiteHeader />
      </TopBar>
      <main id="main">
        <Hero />
        <Programs />
        <About />
        <Agencies />
        <News />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
