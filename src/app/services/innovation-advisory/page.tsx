import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import InnovationAdvisoryHero from '@/components/services/innovation-advisory/InnovationAdvisoryHero'
import InnovationAdvisoryContent from '@/components/services/innovation-advisory/InnovationAdvisoryContent'

export const metadata = {
  title: 'Innovation Advisory - Wennovate Consulting',
  description: 'Strategic innovation guidance to identify opportunities, develop innovation strategies, and navigate complex market challenges.',
}

export default function InnovationAdvisoryPage() {
  return (
    <>
      <Header />
      <main>
        <InnovationAdvisoryHero />
        <InnovationAdvisoryContent />
      </main>
      <Footer />
    </>
  )
}
