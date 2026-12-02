import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ProductsSection } from '@/components/products-section'
import { ProcessSection } from '@/components/process-section'
import { BusinessSection } from '@/components/business-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <ProcessSection />
        <BusinessSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
