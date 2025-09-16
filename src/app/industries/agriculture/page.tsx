import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AgricultureHero from '@/components/industries/agriculture/AgricultureHero'
import AgricultureContent from '@/components/industries/agriculture/AgricultureContent'

export const metadata = {
  title: 'Agriculture Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for agriculture including precision farming, smart agriculture, food safety, and supply chain solutions.',
}

export default function AgriculturePage() {
  return (
    <>
      <Header />
      <main>
        <AgricultureHero />
        <AgricultureContent />
      </main>
      <Footer />
    </>
  )
}
