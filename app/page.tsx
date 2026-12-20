import { About } from '@/components/about'
import { Booking } from '@/components/booking'
import { DemoBanner } from '@/components/demo-banner'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/hero'
import { HoursLocation } from '@/components/hours-location'
import { Reviews } from '@/components/reviews'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Ticker } from '@/components/ticker'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <>
      <DemoBanner />
      <SiteHeader />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <About />
        <Reviews />
        <Faq />
        <Booking />
        <HoursLocation />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
