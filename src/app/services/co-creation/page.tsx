import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CoCreationHero from '@/components/services/co-creation/CoCreationHero'
import CoCreationContent from '@/components/services/co-creation/CoCreationContent'

export const metadata = {
  title: 'Co-Creation - Wennovate Consulting',
  description: 'Collaborative approach to develop solutions with stakeholders, ensuring market fit and user adoption through design thinking and co-creation.',
}

export default function CoCreationPage() {
  return (
    <>
      <Header />
      <main>
        <CoCreationHero />
        <CoCreationContent />
      </main>
      <Footer />
    </>
  )
}
