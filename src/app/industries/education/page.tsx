import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import EducationHero from '@/components/industries/education/EducationHero'
import EducationContent from '@/components/industries/education/EducationContent'

export const metadata = {
  title: 'Education Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for education including EdTech solutions, online learning, skills development, and learning analytics.',
}

export default function EducationPage() {
  return (
    <>
      <Header />
      <main>
        <EducationHero />
        <EducationContent />
      </main>
      <Footer />
    </>
  )
}
