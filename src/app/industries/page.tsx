import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import IndustriesHero from '@/components/industries/IndustriesHero'
import IndustriesOverview from '@/components/industries/IndustriesOverview'

export const metadata = {
  title: 'Industries - Wennovate Consulting',
  description: 'Explore our industry expertise across Financial Services, Health & Wellness, Agriculture, and Tourism with specialized innovation solutions.',
}

export default function IndustriesPage() {
  return (
    <>
      <Header />
      <main>
        <IndustriesHero />
        <IndustriesOverview />
      </main>
      <Footer />
    </>
  )
}
