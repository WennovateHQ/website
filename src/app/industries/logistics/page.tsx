import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import LogisticsHero from '@/components/industries/logistics/LogisticsHero'
import LogisticsContent from '@/components/industries/logistics/LogisticsContent'

export const metadata = {
  title: 'Logistics Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for logistics including supply chain optimization, last-mile delivery, warehouse automation, and fleet management.',
}

export default function LogisticsPage() {
  return (
    <>
      <Header />
      <main>
        <LogisticsHero />
        <LogisticsContent />
      </main>
      <Footer />
    </>
  )
}
