import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Ventures } from '@/components/ventures'
import { Philosophy } from '@/components/philosophy'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Ventures />
        <Philosophy />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
