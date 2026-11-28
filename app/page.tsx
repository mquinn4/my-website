import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { LatestNews } from '@/components/latest-news'
import { About } from '@/components/about'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Experience />
        <LatestNews />
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
