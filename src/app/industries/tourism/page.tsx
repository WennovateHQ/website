import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import TourismHero from '@/components/industries/tourism/TourismHero'
import TourismContent from '@/components/industries/tourism/TourismContent'

export const metadata = {
  title: 'Tourism Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for tourism including digital tourism, sustainable travel, experience design, and destination marketing solutions.',
}

export default function TourismPage() {
  return (
    <>
      <Header />
      <main>
        <TourismHero />
        <TourismContent />
      </main>
      <Footer />
    </>
  )
}
