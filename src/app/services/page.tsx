import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesOverview from '@/components/services/ServicesOverview'

export const metadata = {
  title: 'Services - Wennovate Consulting',
  description: 'Explore our comprehensive innovation consulting services including Innovation Advisory, Co-Creation, Training & Development, and Product Development.',
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesOverview />
      </main>
      <Footer />
    </>
  )
}
