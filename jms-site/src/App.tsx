import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { TrustStrip } from './components/TrustStrip'
import { ServicesSection } from './components/ServicesSection'
import { GarageFeature } from './components/GarageFeature'
import { FrontDoorFeature } from './components/FrontDoorFeature'
import { RepairsSection } from './components/RepairsSection'
import { WhyChoose } from './components/WhyChoose'
import { GallerySection } from './components/GallerySection'
import { ServiceArea } from './components/ServiceArea'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FaqSection } from './components/FaqSection'
import { FinalCta } from './components/FinalCta'
import { ContactSection } from './components/ContactSection'
import { SiteFooter } from './components/SiteFooter'
import { MobileActionBar } from './components/MobileActionBar'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-gold"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main>
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <GarageFeature />
        <FrontDoorFeature />
        <RepairsSection />
        <WhyChoose />
        <GallerySection />
        <ServiceArea />
        <TestimonialsSection />
        <FaqSection />
        <FinalCta />
        <ContactSection />
      </main>

      <SiteFooter />
      <MobileActionBar />

      {/* breathing room so the mobile action bar never covers the footer text */}
      <div className="h-20 bg-ink lg:hidden" aria-hidden="true" />
    </div>
  )
}
